import {Readable, Writable} from 'stream';

export interface IFile {
  buffer: Buffer;
  mimeType: string;
  originalname?: string;
  size?: number;
}

export interface IUploadOptions {
  isPublic?: boolean;
  contentType?: string;
}

export interface IUploadResult {
  path: string;
  publicUrl: string;
}

export interface IStorageService {
  upload(
    path: string,
    file: IFile | {buffer: Buffer; mimeType: string},
    options?: IUploadOptions,
  ): Promise<IUploadResult>;

  delete(path: string): Promise<void>;

  deleteByPath(path: string): Promise<void>;

  fileUrl(path: string): Promise<string>;

  createWriteStream(fileName: string, options?: IUploadOptions): Writable;

  createReadStream(path: string): Promise<Readable>;

  download(path: string): Promise<[Buffer]>;

  fileUrl(path: string): Promise<string>;
}
