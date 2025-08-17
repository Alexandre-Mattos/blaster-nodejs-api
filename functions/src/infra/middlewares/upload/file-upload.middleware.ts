import {Request, Response, NextFunction} from 'express';
import {ValidationError} from '@/infra/base/errors';
import busboy from 'busboy';
import {Readable} from 'stream';
interface FileUploadInfo extends busboy.FileInfo {
  stream: Readable;
  inputName: string;
  buffer: Buffer;
}

export function fileUploadMiddleware(
  request: Request,
  _response: Response,
  next: NextFunction,
) {
  const contentType = request.headers['content-type'] || '';
  if (!/multipart\/form-data/i.test(contentType)) {
    return next();
  }

  const req = request as Request & {
    rawBody?: Buffer;
    files?: {[fieldname: string]: FileUploadInfo | FileUploadInfo[]};
  };
  if (!req.rawBody) {
    const chunks: Buffer[] = [];

    request.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
    });

    request.on('end', () => {
      req.rawBody = Buffer.concat(chunks);
      processWithBusboy();
    });

    request.on('error', error => {
      next(
        new ValidationError(
          `Erro ao ler dados da requisição: ${error.message}`,
        ),
      );
    });
  } else {
    processWithBusboy();
  }

  function processWithBusboy() {
    try {
      const busboyHandle = busboy({
        headers: request.headers,
        limits: {
          fileSize: 5 * 1024 * 1024, // 5MB
          files: 10,
          fields: 50,
          fieldSize: 1024 * 1024, // 1MB
        },
      });

      busboyHandle.on('field', (name: string, value: string) => {
        request.body[name] = value;
      });

      busboyHandle.on(
        'file',
        (inputName: string, stream: Readable, info: busboy.FileInfo) => {
          const chunks: Buffer[] = [];

          stream.on('data', (buffer: Buffer) => {
            chunks.push(buffer);
          });

          stream.on('end', () => {
            const finalBuffer = Buffer.concat(chunks);

            if (req.files === undefined) {
              req.files = {};
            }
            const fileInfo = {
              ...info,
              stream,
              inputName,
              buffer: finalBuffer,
            };

            if (req.files[inputName]) {
              if (!Array.isArray(req.files[inputName])) {
                req.files[inputName] = [req.files[inputName] as FileUploadInfo];
              }
              (req.files[inputName] as FileUploadInfo[]).push(fileInfo);
            } else {
              req.files[inputName] = fileInfo;
            }

            console.log(
              `File processed: ${inputName}, size: ${finalBuffer.length} bytes`,
            );
          });

          stream.on('error', () => {
            throw new ValidationError(
              'Erro no processamento do arquivo: máximo 5MB',
            );
          });
        },
      );

      busboyHandle.on('error', (error: unknown) => {
        next(
          new ValidationError(
            `Erro no parsing: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
          ),
        );
      });

      busboyHandle.on('finish', () => {
        console.log('=== FILE UPLOAD MIDDLEWARE SUCCESS ===');
        if (req.files) {
          const fileKeys = Object.keys(req.files);
          console.log('Files:', fileKeys);
          for (const key of fileKeys) {
            const fileOrFiles = req.files[key];
            if (Array.isArray(fileOrFiles)) {
              console.log(`${key}: Array with ${fileOrFiles.length} files`);
            } else {
              console.log(`${key}: Single file - ${fileOrFiles.filename}`);
            }
          }
        }
        console.log('Fields:', Object.keys(request.body));
        next();
      });
      if (req.rawBody) {
        busboyHandle.end(req.rawBody);
      } else {
        throw new Error('No rawBody available for processing');
      }
    } catch (error) {
      next(
        new ValidationError(
          `Erro interno: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        ),
      );
    }
  }
}

export default fileUploadMiddleware;
