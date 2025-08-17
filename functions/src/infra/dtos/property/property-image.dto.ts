import {z} from 'zod';

export const uploadPropertyImageSchema = z.object({
  caption: z.string().optional(),
  order: z.coerce.number().int().min(0).default(0),
  isMain: z.coerce.boolean().default(false),
});

export type UploadPropertyImageDTO = z.infer<typeof uploadPropertyImageSchema>;

export const updatePropertyImageSchema = z.object({
  caption: z.string().optional(),
  order: z.number().int().min(0).optional(),
  isMain: z.boolean().optional(),
});

export type UpdatePropertyImageDTO = z.infer<typeof updatePropertyImageSchema>;
export const uploadMultiplePropertyImagesSchema = z.object({
  captions: z.array(z.string().optional()).optional(),
  orders: z.array(z.coerce.number().int().min(0)).optional(),
  isMain: z.array(z.coerce.boolean()).optional(),
});
export const uploadMultiplePropertyImagesWithMetadataSchema = z.object({
  metadata: z
    .array(
      z.object({
        caption: z.string().optional(),
        order: z.coerce.number().int().min(0).optional(),
        isMain: z.coerce.boolean().optional(),
      }),
    )
    .optional(),
});

export type UploadMultiplePropertyImagesDTO = z.infer<
  typeof uploadMultiplePropertyImagesSchema
>;

export type UploadMultiplePropertyImagesWithMetadataDTO = z.infer<
  typeof uploadMultiplePropertyImagesWithMetadataSchema
>;
