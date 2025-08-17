import {Request, Response} from 'express';
import {ValidationError} from '@/infra/base/errors';
import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {
  UploadMultiplePropertyImagesUseCase,
  uploadMultiplePropertyImagesUseCase,
} from '@/domain/use-cases/property/upload-multiple-property-images.use-case';
interface FileUploadInfo {
  filename: string;
  mimeType: string;
  buffer: Buffer;
  inputName: string;
}

type UseCase = UploadMultiplePropertyImagesUseCase;

export class UploadMultiplePropertyImagesController {
  constructor(private readonly uploadMultiplePropertyImagesUseCase: UseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id: propertyId} = request.params;
    const req = request as Request & {
      files?: {[fieldname: string]: FileUploadInfo | FileUploadInfo[]};
    };

    if (!req.files) {
      throw new ValidationError('Nenhum arquivo foi enviado');
    }

    console.log('Files received:', Object.keys(req.files));
    console.log('Fields in body:', Object.keys(request.body));
    const fileKeys = Object.keys(req.files);
    const imageFiles: FileUploadInfo[] = [];
    for (const key of fileKeys) {
      const fileOrFiles = req.files[key];
      if (Array.isArray(fileOrFiles)) {
        for (const file of fileOrFiles) {
          if (file && (file as FileUploadInfo).buffer) {
            imageFiles.push(file as FileUploadInfo);
          }
        }
      } else {
        if (fileOrFiles && (fileOrFiles as FileUploadInfo).buffer) {
          imageFiles.push(fileOrFiles as FileUploadInfo);
        }
      }
    }

    if (imageFiles.length === 0) {
      throw new ValidationError('Nenhum arquivo válido foi encontrado');
    }

    console.log(`Processing ${imageFiles.length} files`);
    let processedFiles: Array<{
      buffer: Buffer;
      mimeType: string;
      originalname: string;
      size: number;
      caption?: string;
      order?: number;
      isMain?: boolean;
    }>;

    if (request.body.metadata) {
      try {
        const metadata = JSON.parse(request.body.metadata);
        console.log('Metadata parsed:', metadata);

        processedFiles = imageFiles.map((file, index) => ({
          buffer: file.buffer,
          mimeType: file.mimeType,
          originalname: file.filename,
          size: file.buffer.length,
          caption: metadata[index]?.caption,
          order: metadata[index]?.order ?? index + 1,
          isMain: metadata[index]?.isMain ?? index === 0,
        }));
      } catch (error) {
        throw new ValidationError('Metadata deve ser um JSON válido');
      }
    } else {
      processedFiles = imageFiles.map((file, index) => ({
        buffer: file.buffer,
        mimeType: file.mimeType,
        originalname: file.filename,
        size: file.buffer.length,
        caption: request.body.caption,
        order: index + 1,
        isMain: index === 0,
      }));
    }

    console.log(
      'Processed files:',
      processedFiles.map(f => ({
        name: f.originalname,
        size: f.size,
        mimeType: f.mimeType,
      })),
    );

    const result = await this.uploadMultiplePropertyImagesUseCase.execute({
      propertyId,
      files: processedFiles,
    });

    return response.status(201).json({
      data: result.map((image: PropertyImageEntity) => ({
        id: image.id,
        propertyId: image.propertyId,
        imageUrl: image.imageUrl,
        publicUrl: image.publicUrl,
        caption: image.caption,
        order: image.order,
        isMain: image.isMain,
      })),
      message: `${result.length} imagens enviadas com sucesso`,
    });
  }
}

export const uploadMultiplePropertyImagesController =
  new UploadMultiplePropertyImagesController(
    uploadMultiplePropertyImagesUseCase,
  );
