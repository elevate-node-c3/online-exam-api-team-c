import { z } from 'zod';
import { UserRole } from '@common/enum/userRole.enum';

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id format');

/* ---------------------------- Diploma ---------------------------- */

export const createDiplomaSchema = z.object({
  body: z.object({
    title: z.string().trim().min(2).max(150),
    description: z.string().trim().min(2).max(2000),
    iconUrl: z.string().trim().url('iconUrl must be a valid URL')
  })
});

export const updateDiplomaSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      title: z.string().trim().min(2).max(150).optional(),
      description: z.string().trim().min(2).max(2000).optional(),
      iconUrl: z.string().trim().url('iconUrl must be a valid URL').optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided to update'
    })
});

export const diplomaIdParamSchema = z.object({
  params: z.object({ id: objectId })
});

/* ------------------------------ Quiz ------------------------------ */

export const createQuizSchema = z.object({
  body: z.object({
    title: z.string().trim().min(2).max(150),
    duration: z.number().int().positive('duration must be a positive number of minutes'),
    numOfQuestions: z.number().int().positive(),
    instructions: z.array(z.string().trim().min(1)).min(1, 'At least one instruction is required'),
    iconUrl: z.string().trim().url('iconUrl must be a valid URL'),
    type: z.string().trim().min(2).max(50),
    diplomaId: objectId
  })
});

export const updateQuizSchema = z.object({
  params: z.object({ id: objectId }),
  body: z
    .object({
      title: z.string().trim().min(2).max(150).optional(),
      duration: z.number().int().positive().optional(),
      numOfQuestions: z.number().int().positive().optional(),
      instructions: z.array(z.string().trim().min(1)).min(1).optional(),
      iconUrl: z.string().trim().url('iconUrl must be a valid URL').optional(),
      type: z.string().trim().min(2).max(50).optional(),
      diplomaId: objectId.optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided to update'
    })
});

export const quizIdParamSchema = z.object({
  params: z.object({ id: objectId })
});

/* ------------------------------ User ------------------------------ */

export const updateUserRoleSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({
    role: z.nativeEnum(UserRole, { errorMap: () => ({ message: 'Invalid role' }) })
  })
});

export const userIdParamSchema = z.object({
  params: z.object({ id: objectId })
});

export type CreateDiplomaInput = z.infer<typeof createDiplomaSchema>['body'];
export type UpdateDiplomaInput = z.infer<typeof updateDiplomaSchema>['body'];
export type CreateQuizInput = z.infer<typeof createQuizSchema>['body'];
export type UpdateQuizInput = z.infer<typeof updateQuizSchema>['body'];
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>['body'];