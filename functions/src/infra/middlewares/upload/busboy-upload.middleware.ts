import {Request, Response, NextFunction} from 'express';
import {ValidationError} from '@/infra/base/errors';
import busboy from 'busboy';
import {Readable} from 'stream';
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
] as const;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

interface UploadedFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
}

/**
 * Middleware para upload de arquivo único
 * Campo esperado: "file"
 */
export function singleFileUploadMiddleware(
  request: Request & {uploadedFile?: UploadedFile},
  response: Response,
  next: NextFunction,
) {
  console.log('=== BUSBOY SINGLE UPLOAD START ===');
  console.log('Headers:', {
    contentType: request.headers['content-type'],
    contentLength: request.headers['content-length'],
  });
  const contentType = request.headers['content-type'] || '';
  if (!/multipart\/form-data/i.test(contentType)) {
    console.log('Not multipart/form-data, skipping');
    return next();
  }
  request.on('close', () => console.log('Request stream closed'));
  request.on('end', () => console.log('Request stream ended'));

  const fields: {[key: string]: string} = {};
  let uploadedFile: UploadedFile | null = null;
  let hasError = false;
  let isFinished = false;

  try {
    const bb = busboy({
      headers: request.headers,
      limits: {
        fileSize: MAX_FILE_SIZE,
        files: 1,
        fields: 20,
        fieldSize: 1024 * 1024, // 1MB para campos de texto
      },
    });
    bb.on('field', (name: string, value: string) => {
      if (hasError || isFinished) return;
      console.log(`Field: ${name} = ${value}`);
      fields[name] = value;
    });
    bb.on(
      'file',
      (fieldname: string, stream: Readable, info: busboy.FileInfo) => {
        if (hasError || isFinished) {
          stream.resume(); // Drena o stream
          return;
        }

        console.log('File received:', {
          fieldname,
          filename: info.filename,
          mimetype: info.mimeType,
        });
        if (fieldname !== 'file') {
          hasError = true;
          isFinished = true;
          stream.resume(); // Drena o stream
          return next(
            new ValidationError(
              `Campo de arquivo deve ser 'file', recebido: '${fieldname}'`,
            ),
          );
        }
        if (
          !ALLOWED_MIME_TYPES.includes(
            info.mimeType as (typeof ALLOWED_MIME_TYPES)[number],
          )
        ) {
          hasError = true;
          isFinished = true;
          stream.resume();
          return next(
            new ValidationError(
              `Tipo de arquivo não permitido: ${info.mimeType}. Use: ${ALLOWED_MIME_TYPES.join(', ')}`,
            ),
          );
        }

        const chunks: Buffer[] = [];
        let size = 0;

        stream.on('data', (chunk: Buffer) => {
          if (hasError || isFinished) return;

          size += chunk.length;
          if (size > MAX_FILE_SIZE) {
            hasError = true;
            isFinished = true;
            stream.resume();
            return next(
              new ValidationError(
                `Arquivo muito grande: ${Math.round(size / 1024 / 1024)}MB. Máximo: ${Math.round(MAX_FILE_SIZE / 1024 / 1024)}MB`,
              ),
            );
          }

          chunks.push(chunk);
        });

        stream.on('end', () => {
          if (hasError || isFinished) return;

          const buffer = Buffer.concat(chunks);
          uploadedFile = {
            fieldname,
            originalname: info.filename || 'unknown',
            encoding: info.encoding || '7bit',
            mimetype: info.mimeType,
            buffer,
            size: buffer.length,
          };

          console.log('File processed successfully:', {
            originalname: uploadedFile.originalname,
            size: uploadedFile.size,
          });
        });

        stream.on('error', (error: Error) => {
          if (hasError || isFinished) return;
          hasError = true;
          isFinished = true;
          console.error('Stream error:', error);
          next(
            new ValidationError(
              `Erro no processamento do arquivo: ${error.message}`,
            ),
          );
        });
      },
    );

    bb.on('error', (error: Error) => {
      if (hasError || isFinished) return;
      hasError = true;
      isFinished = true;
      console.error('Busboy error:', error);
      next(new ValidationError(`Erro no parsing: ${error.message}`));
    });

    bb.on('close', () => {
      console.log('Busboy closed');
    });

    bb.on('finish', () => {
      if (hasError || isFinished) return;
      isFinished = true;

      console.log('Busboy finished processing');
      Object.assign(request.body, fields);

      if (!uploadedFile) {
        return next(new ValidationError('Nenhum arquivo foi enviado'));
      }
      request.file = {
        fieldname: uploadedFile.fieldname,
        originalname: uploadedFile.originalname,
        encoding: uploadedFile.encoding,
        mimetype: uploadedFile.mimetype,
        size: uploadedFile.size,
        buffer: uploadedFile.buffer,
        destination: '',
        filename: uploadedFile.originalname,
        path: '',
        stream: new Readable(),
      };
      request.uploadedFile = uploadedFile;

      console.log('=== BUSBOY SUCCESS ===');
      console.log('File:', uploadedFile.originalname);
      console.log('Fields:', Object.keys(fields));
      console.log('=== BUSBOY SINGLE UPLOAD END ===');

      next();
    });
    const timeout = setTimeout(() => {
      if (!isFinished && !hasError) {
        hasError = true;
        isFinished = true;
        next(new ValidationError('Timeout no processamento do upload'));
      }
    }, 30000); // 30 segundos

    bb.on('finish', () => {
      clearTimeout(timeout);
    });

    bb.on('error', () => {
      clearTimeout(timeout);
    });
    request.pipe(bb);
  } catch (error) {
    console.error('Middleware error:', error);
    if (!hasError && !isFinished) {
      next(
        new ValidationError(
          `Erro interno: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        ),
      );
    }
  }
}

/**
 * Middleware para upload de múltiplos arquivos
 * Campo esperado: "images"
 */
export function multipleFilesUploadMiddleware(
  request: Request & {uploadedFiles?: UploadedFile[]},
  response: Response,
  next: NextFunction,
) {
  console.log('=== BUSBOY MULTIPLE UPLOAD START ===');
  const contentType = request.headers['content-type'] || '';
  if (!/multipart\/form-data/i.test(contentType)) {
    return next();
  }
  request.on('close', () => console.log('Request multiple stream closed'));
  request.on('end', () => console.log('Request multiple stream ended'));

  const fields: {[key: string]: string | string[]} = {};
  const uploadedFiles: UploadedFile[] = [];
  let hasError = false;
  let isFinished = false;
  let fileCount = 0;

  try {
    const bb = busboy({
      headers: request.headers,
      limits: {
        fileSize: MAX_FILE_SIZE,
        files: 10,
        fields: 50,
        fieldSize: 1024 * 1024,
      },
    });

    bb.on('field', (name: string, value: string) => {
      if (hasError || isFinished) return;
      if (fields[name]) {
        if (Array.isArray(fields[name])) {
          (fields[name] as string[]).push(value);
        } else {
          fields[name] = [fields[name] as string, value];
        }
      } else {
        fields[name] = value;
      }
    });

    bb.on(
      'file',
      (fieldname: string, stream: Readable, info: busboy.FileInfo) => {
        if (hasError || isFinished) {
          stream.resume();
          return;
        }

        if (fieldname !== 'images') {
          hasError = true;
          isFinished = true;
          stream.resume();
          return next(
            new ValidationError(
              `Campo deve ser 'images', recebido: '${fieldname}'`,
            ),
          );
        }

        fileCount++;
        if (fileCount > 10) {
          hasError = true;
          isFinished = true;
          stream.resume();
          return next(new ValidationError('Máximo 10 arquivos permitidos'));
        }

        if (
          !ALLOWED_MIME_TYPES.includes(
            info.mimeType as (typeof ALLOWED_MIME_TYPES)[number],
          )
        ) {
          hasError = true;
          isFinished = true;
          stream.resume();
          return next(
            new ValidationError(`Tipo não permitido: ${info.mimeType}`),
          );
        }

        const chunks: Buffer[] = [];
        let size = 0;

        stream.on('data', (chunk: Buffer) => {
          if (hasError || isFinished) return;

          size += chunk.length;
          if (size > MAX_FILE_SIZE) {
            hasError = true;
            isFinished = true;
            stream.resume();
            return next(
              new ValidationError(`Arquivo muito grande: ${info.filename}`),
            );
          }

          chunks.push(chunk);
        });

        stream.on('end', () => {
          if (hasError || isFinished) return;

          const buffer = Buffer.concat(chunks);
          uploadedFiles.push({
            fieldname,
            originalname: info.filename || `file_${uploadedFiles.length}`,
            encoding: info.encoding || '7bit',
            mimetype: info.mimeType,
            buffer,
            size: buffer.length,
          });
        });

        stream.on('error', (error: Error) => {
          if (hasError || isFinished) return;
          hasError = true;
          isFinished = true;
          next(new ValidationError(`Erro no arquivo: ${error.message}`));
        });
      },
    );

    bb.on('error', (error: Error) => {
      if (hasError || isFinished) return;
      hasError = true;
      isFinished = true;
      next(new ValidationError(`Erro de parsing: ${error.message}`));
    });

    bb.on('close', () => {
      console.log('Busboy multiple closed');
    });

    bb.on('finish', () => {
      if (hasError || isFinished) return;
      isFinished = true;
      if (fields.metadata && typeof fields.metadata === 'string') {
        try {
          const parsed = JSON.parse(fields.metadata);
          Object.assign(fields, parsed);
        } catch {
          return next(new ValidationError('Metadata deve ser JSON válido'));
        }
      }

      Object.assign(request.body, fields);

      if (uploadedFiles.length === 0) {
        return next(new ValidationError('Nenhum arquivo foi enviado'));
      }
      request.files = uploadedFiles.map(file => ({
        fieldname: file.fieldname,
        originalname: file.originalname,
        encoding: file.encoding,
        mimetype: file.mimetype,
        size: file.size,
        buffer: file.buffer,
        destination: '',
        filename: file.originalname,
        path: '',
        stream: new Readable(),
      }));

      request.uploadedFiles = uploadedFiles;

      console.log(`=== BUSBOY SUCCESS: ${uploadedFiles.length} files ===`);
      next();
    });
    const timeout = setTimeout(() => {
      if (!isFinished && !hasError) {
        hasError = true;
        isFinished = true;
        next(new ValidationError('Timeout no processamento do upload'));
      }
    }, 45000); // 45 segundos para múltiplos arquivos

    bb.on('finish', () => {
      clearTimeout(timeout);
    });

    bb.on('error', () => {
      clearTimeout(timeout);
    });

    request.pipe(bb);
  } catch (error) {
    if (!hasError && !isFinished) {
      next(
        new ValidationError(
          `Erro interno: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        ),
      );
    }
  }
}
