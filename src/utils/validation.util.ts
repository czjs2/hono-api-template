import { z } from 'zod';

export const nonEmptyObjectSchema = (schema: z.ZodObject<any>, errorMessage: string = 'At least one key must be provided') =>
		schema.refine(
			val => {
				const keys = Object.keys(val);
				return keys.length >= 1;
			},
			{ message: errorMessage }
	);

export const paginationSchema = z.object({
	page: z.coerce.number().int().min(1).optional().default(1),
	limit: z.coerce.number().int().min(1).max(20).optional().default(10),
});
