import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import * as adminService from './admin.service';

/* ---------------------------- Diploma ---------------------------- */

export const createDiploma = asyncHandler(async (req: Request, res: Response) => {
  const diploma = await adminService.createDiploma(req.body);
  res.status(201).json({ success: true, message: 'Diploma created successfully', data: diploma });
});

export const getAllDiplomas = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const result = await adminService.getAllDiplomas(page, limit);
  res.status(200).json({ success: true, message: 'Diplomas fetched successfully', data: result });
});

export const getDiplomaById = asyncHandler(async (req: Request, res: Response) => {
  const diploma = await adminService.getDiplomaById(req.params.id);
  res.status(200).json({ success: true, message: 'Diploma fetched successfully', data: diploma });
});

export const updateDiploma = asyncHandler(async (req: Request, res: Response) => {
  const diploma = await adminService.updateDiploma(req.params.id, req.body);
  res.status(200).json({ success: true, message: 'Diploma updated successfully', data: diploma });
});

export const deleteDiploma = asyncHandler(async (req: Request, res: Response) => {
  await adminService.deleteDiploma(req.params.id);
  res.status(200).json({ success: true, message: 'Diploma deleted successfully' });
});

/* ------------------------------ Quiz ------------------------------ */

export const createQuiz = asyncHandler(async (req: Request, res: Response) => {
  const quiz = await adminService.createQuiz(req.body);
  res.status(201).json({ success: true, message: 'Quiz created successfully', data: quiz });
});

export const getAllQuizzes = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const diplomaId = typeof req.query.diplomaId === 'string' ? req.query.diplomaId : undefined;
  const result = await adminService.getAllQuizzes(page, limit, diplomaId);
  res.status(200).json({ success: true, message: 'Quizzes fetched successfully', data: result });
});

export const getQuizById = asyncHandler(async (req: Request, res: Response) => {
  const quiz = await adminService.getQuizById(req.params.id);
  res.status(200).json({ success: true, message: 'Quiz fetched successfully', data: quiz });
});

export const updateQuiz = asyncHandler(async (req: Request, res: Response) => {
  const quiz = await adminService.updateQuiz(req.params.id, req.body);
  res.status(200).json({ success: true, message: 'Quiz updated successfully', data: quiz });
});

export const deleteQuiz = asyncHandler(async (req: Request, res: Response) => {
  await adminService.deleteQuiz(req.params.id);
  res.status(200).json({ success: true, message: 'Quiz deleted successfully' });
});

/* ------------------------------ User ------------------------------ */

export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const result = await adminService.getAllUsers(page, limit);
  res.status(200).json({ success: true, message: 'Users fetched successfully', data: result });
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await adminService.getUserById(req.params.id);
  res.status(200).json({ success: true, message: 'User fetched successfully', data: user });
});

export const updateUserRole = asyncHandler(async (req: Request, res: Response) => {
  const user = await adminService.updateUserRole(req.params.id, req.body.role);
  res.status(200).json({ success: true, message: 'User role updated successfully', data: user });
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await adminService.deleteUser(req.params.id);
  res.status(200).json({ success: true, message: 'User deleted successfully' });
});