import {Request, Response} from 'express';
import {
  uploadPropertyImageUseCase,
  UploadPropertyImageUseCase,
} from '@/domain/use-cases/property/upload-property-image.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {uploadPropertyImageSchema} from '@/infra/dtos/property/property-image.dto';
import {ValidationError} from '@/infra/base/errors';
import '@/infra/types';

export class UploadPropertyImageController {
  constructor(private uploadPropertyImageUseCase: UploadPropertyImageUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id: propertyId} = request.params;
    const req = request as Request & {
      files?: {
        [fieldname: string]: {
          buffer: Buffer;
          filename: string;
          mimeType: string;
          encoding: string;
        };
      };
    };

    const file = req.files?.['file'];

    if (!file) {
      throw new ValidationError('Nenhum arquivo foi enviado');
    }

    const data = validateDTO(uploadPropertyImageSchema, request.body);

    const uploadedImage = await this.uploadPropertyImageUseCase.execute({
      propertyId,
      file: {
        buffer: file.buffer,
        originalname: file.filename,
        mimeType: file.mimeType, // Usar mimeType do busboy
        size: file.buffer.length,
      },
      caption: data.caption,
      order: data.order,
      isMain: data.isMain || false,
    });

    return response.status(201).json({
      success: true,
      data: {
        id: uploadedImage.id,
        propertyId: uploadedImage.propertyId,
        imageUrl: uploadedImage.imageUrl,
        publicUrl: uploadedImage.publicUrl,
        caption: uploadedImage.caption,
        order: uploadedImage.order,
        isMain: uploadedImage.isMain,
      },
    });
  }
}

export const uploadPropertyImageController = new UploadPropertyImageController(
  uploadPropertyImageUseCase,
);
