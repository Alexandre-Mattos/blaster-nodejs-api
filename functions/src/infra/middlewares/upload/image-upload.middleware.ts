import multer from 'multer';
import {ValidationError} from '@/infra/base/errors';
import {Request, Response, NextFunction} from 'express';
const multerConfig = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
    fieldSize: 10 * 1024 * 1024, // 10MB para campos
    fieldNameSize: 1000,
    fields: 100,
    files: 50,
  },
  fileFilter: (req, file, cb) => {
    console.log('=== MULTER FILE FILTER ===');
    console.log('File details:', {
      fieldname: file.fieldname,
      originalname: file.originalname,
      mimetype: file.mimetype,
      encoding: file.encoding,
    });

    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (allowedMimes.includes(file.mimetype)) {
      console.log('✅ File type accepted');
      cb(null, true);
    } else {
      console.log('❌ File type rejected:', file.mimetype);
      cb(null, false);
    }
  },
});
export function safeImageUploadMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log('=== SAFE IMAGE UPLOAD MIDDLEWARE START ===');
  console.log('Headers:', {
    contentType: req.headers['content-type'],
    contentLength: req.headers['content-length'],
    userAgent: req.headers['user-agent'],
  });

  const upload = multerConfig.single('file');

  upload(req, res, (error: unknown) => {
    if (error) {
      console.log('=== MULTER ERROR ===');
      console.log('Error type:', error.constructor?.name);
      console.log('Error message:', (error as Error).message);
      console.log('Error code:', (error as {code?: string}).code);
      console.log('Error field:', (error as {field?: string}).field);
      console.log('Error stack:', (error as Error).stack);

      let errorMessage = 'Erro no upload do arquivo';

      if (error instanceof multer.MulterError) {
        switch (error.code) {
          case 'LIMIT_FILE_SIZE':
            errorMessage = 'Arquivo muito grande. Máximo permitido: 50MB';
            break;
          case 'LIMIT_FILE_COUNT':
            errorMessage = 'Muitos arquivos enviados';
            break;
          case 'LIMIT_FIELD_KEY':
            errorMessage = 'Nome do campo muito longo';
            break;
          case 'LIMIT_FIELD_VALUE':
            errorMessage = 'Valor do campo muito longo';
            break;
          case 'LIMIT_FIELD_COUNT':
            errorMessage = 'Muitos campos enviados';
            break;
          case 'LIMIT_UNEXPECTED_FILE':
            errorMessage = `Campo inesperado: ${error.field}`;
            break;
          case 'MISSING_FIELD_NAME':
            errorMessage = 'Nome do campo em falta';
            break;
          default:
            errorMessage = `Erro Multer: ${error.message}`;
        }
      } else if (error instanceof ValidationError) {
        errorMessage = error.message;
      } else if ((error as Error).message?.includes('Unexpected end of form')) {
        errorMessage = 'Dados de upload incompletos - tente novamente';
      }

      console.log('Final error message:', errorMessage);
      throw new ValidationError(errorMessage);
    }

    console.log('=== MULTER SUCCESS ===');
    console.log(
      'File uploaded:',
      req.file
        ? {
            fieldname: req.file.fieldname,
            originalname: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
          }
        : 'No file',
    );
    console.log('Body fields:', Object.keys(req.body));
    console.log('=== SAFE IMAGE UPLOAD MIDDLEWARE END ===');

    next();
  });
}
export function safeMultipleImagesUploadMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log('=== SAFE MULTIPLE IMAGES UPLOAD MIDDLEWARE START ===');
  console.log('Headers:', {
    contentType: req.headers['content-type'],
    contentLength: req.headers['content-length'],
  });

  const upload = multerConfig.array('images', 10);

  upload(req, res, (error: unknown) => {
    if (error) {
      console.log('=== MULTER MULTIPLE ERROR ===');
      console.log('Error:', error);

      let errorMessage = 'Erro no upload dos arquivos';

      if (error instanceof multer.MulterError) {
        switch (error.code) {
          case 'LIMIT_FILE_SIZE':
            errorMessage =
              'Um ou mais arquivos são muito grandes. Máximo: 50MB por arquivo';
            break;
          case 'LIMIT_FILE_COUNT':
            errorMessage = 'Muitos arquivos. Máximo: 10 arquivos';
            break;
          case 'LIMIT_UNEXPECTED_FILE':
            errorMessage = `Campo inesperado: ${error.field}. Use 'images'`;
            break;
          default:
            errorMessage = `Erro Multer: ${error.message}`;
        }
      } else if (error instanceof ValidationError) {
        errorMessage = error.message;
      }

      throw new ValidationError(errorMessage);
    }

    console.log('=== MULTER MULTIPLE SUCCESS ===');
    console.log(
      'Files uploaded:',
      Array.isArray(req.files) ? req.files.length : 0,
    );
    console.log('Body fields:', Object.keys(req.body));
    console.log('=== SAFE MULTIPLE IMAGES UPLOAD MIDDLEWARE END ===');

    next();
  });
}
