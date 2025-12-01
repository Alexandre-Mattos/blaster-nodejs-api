import {randomUUID} from 'crypto';
import {Readable, Writable} from 'stream';
import {FirebaseService} from '@/infra/firebase/firebase.service';
import {getStorage} from 'firebase-admin/storage';
import {
  IFile,
  IStorageService,
  IUploadOptions,
  IUploadResult,
} from './IStorageService';
import {UploadError} from './errors/upload.error';
import {UrlNotFoundError} from './errors/url-not-found.error';

export class FirebaseStorageService implements IStorageService {
  private readonly bucket;

  constructor() {
    this.bucket = getStorage(FirebaseService.firebaseAdmin).bucket();
  }

  public async fileUrl(path: string): Promise<string> {
    const [fileUrl] = await this.bucket.file(path).getSignedUrl({
      expires: Date.now() + 15 * 60 * 1000, // 15 minutos
      action: 'read',
    });

    if (!fileUrl) {
      throw new UrlNotFoundError();
    }

    return fileUrl;
  }

  public async upload(
    path: string,
    file: IFile | {buffer: Buffer; mimeType: string},
    options?: IUploadOptions,
  ): Promise<IUploadResult> {
    const fileName = `${randomUUID()}.${this.getFileExtension(file.mimeType)}`;
    const completeFilePath = `${path}/${fileName}`;

    const storageFile = this.bucket.file(completeFilePath);

    await new Promise<void>((resolve, reject) => {
      storageFile
        .createWriteStream({
          public: options?.isPublic ?? false,
          contentType: file.mimeType,
        })
        .on('finish', () => {
          resolve();
        })
        .on('error', error => {
          reject(new UploadError(`Erro ao fazer upload: ${error.message}`));
        })
        .end(file.buffer);
    });

    let publicUrl: string;
    const isPublic = await this.isFilePublic(storageFile);

    if (isPublic) {
      publicUrl = storageFile.publicUrl();
    } else {
      const [url] = await storageFile.getSignedUrl({
        expires: Date.now() + 15 * 60 * 1000, // 15 minutos
        action: 'read',
      });
      publicUrl = url;
    }

    return {
      path: completeFilePath,
      publicUrl,
    };
  }

  public async delete(path: string): Promise<void> {
    try {
      const cleanPath = this.cleanPath(path);

      const file = this.bucket.file(cleanPath);

      const [exists] = await file.exists();
      if (!exists) {
        return;
      }

      await file.delete();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      console.error(`Erro ao deletar arquivo: ${path}`, error);
      throw new Error(`Erro ao deletar arquivo: ${errorMessage}`);
    }
  }

  private cleanPath(path: string): string {
    const bucketName = this.bucket.name;

    if (path.startsWith(`gs://${bucketName}/`)) {
      return path.replace(`gs://${bucketName}/`, '');
    }

    if (path.includes('storage.googleapis.com')) {
      const match = path.match(/storage\.googleapis\.com\/[^/]+\/(.+)/);
      if (match) {
        return match[1];
      }
    }

    if (path.startsWith(`${bucketName}/`)) {
      return path.replace(`${bucketName}/`, '');
    }

    return path;
  }

  public async deleteByPath(path: string): Promise<void> {
    const [files] = await this.bucket.getFiles({
      prefix: path,
      delimiter: '/',
    });

    if (!files || files.length === 0) {
      throw new Error('Nenhum arquivo encontrado no caminho especificado');
    }

    await Promise.all(files.map(file => file.delete()));
  }

  public createWriteStream(
    fileName: string,
    options?: IUploadOptions,
  ): Writable {
    return this.bucket
      .file(fileName)
      .createWriteStream({
        public: options?.isPublic || false,
        gzip: true,
        contentType: options?.contentType || 'application/octet-stream',
      })
      .on('error', error => {
        throw new UploadError(`Erro no stream de escrita: ${error.message}`);
      });
  }

  public async createReadStream(path: string): Promise<Readable> {
    try {
      const file = this.bucket.file(path);
      const readStream = file.createReadStream();
      return readStream;
    } catch (error) {
      throw new Error(
        `Arquivo não encontrado ou erro ao criar stream: ${error}`,
      );
    }
  }

  public async download(path: string): Promise<[Buffer]> {
    try {
      const file = await this.bucket.file(path).download();
      return file;
    } catch (error) {
      throw new Error(`Erro ao baixar arquivo: ${error}`);
    }
  }

  private getFileExtension(mimeType: string): string {
    const extensions: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/webp': 'webp',
      'image/bmp': 'bmp',
      'image/tiff': 'tiff',
    };

    return extensions[mimeType] || 'bin';
  }

  private async isFilePublic(file: {
    isPublic(): Promise<[boolean]>;
  }): Promise<boolean> {
    try {
      const [isPublic] = await file.isPublic();
      return isPublic;
    } catch {
      return false;
    }
  }
}

export const firebaseStorageService = new FirebaseStorageService();
