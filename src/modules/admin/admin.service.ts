import { DiplomaRepo } from '../../db/repos/diploma.repo.ts';
import { quizRepository } from '../../db/repos/quiz.repository';
import { userRepository } from '../../db/repos/user.repository';
import { ApiError } from '../../utils/errors/ApiError';
import { UserRole } from '@common/enum/userRole.enum';
import {
  CreateDiplomaInput,
  UpdateDiplomaInput,
  CreateQuizInput,
  UpdateQuizInput
} from './validations/admin.validation';

/* ---------------------------- Diploma ---------------------------- */

export async function createDiploma(input: CreateDiplomaInput) {
  return DiplomaRepo.create({ doc: input });
}

export async function getAllDiplomas(page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    DiplomaRepo.find({ options: { skip, limit, sort: { createdAt: -1 } } }),
    DiplomaRepo.count()
  ]);
  return { items, total, page, limit };
}

export async function getDiplomaById(id: string) {
  const diploma = await DiplomaRepo.findOne({ filter: { _id: id } });
  if (!diploma) {
    throw ApiError.notFound('Diploma not found');
  }
  return diploma;
}

export async function updateDiploma(id: string, update: UpdateDiplomaInput) {
  const diploma = await DiplomaRepo.findOneAndUpdate({
    filter: { _id: id },
    update,
    options: { new: true }
  });
  if (!diploma) {
    throw ApiError.notFound('Diploma not found');
  }
  return diploma;
}

export async function deleteDiploma(id: string) {
  // Guard against orphaning quizzes that still reference this diploma.
  const linkedQuiz = await quizRepository.findOne({ filter: { diplomaId: id } });
  if (linkedQuiz) {
    throw ApiError.conflict(
      'Cannot delete this diploma while quizzes are still linked to it. Delete or reassign those quizzes first.'
    );
  }

  const diploma = await diplomaRepository.findOneAndDelete({ filter: { _id: id } });
  if (!diploma) {
    throw ApiError.notFound('Diploma not found');
  }
  return diploma;
}

/* ------------------------------ Quiz ------------------------------ */

export async function createQuiz(input: CreateQuizInput) {
  const diploma = await diplomaRepository.findOne({ filter: { _id: input.diplomaId } });
  if (!diploma) {
    throw ApiError.badRequest('diplomaId does not reference an existing diploma');
  }
  return quizRepository.create({ doc: input });
}

export async function getAllQuizzes(page = 1, limit = 20, diplomaId?: string) {
  const skip = (page - 1) * limit;
  const filter = diplomaId ? { diplomaId } : {};
  const [items, total] = await Promise.all([
    quizRepository.find({ filter, options: { skip, limit, sort: { createdAt: -1 } } }),
    quizRepository.count(filter)
  ]);
  return { items, total, page, limit };
}

export async function getQuizById(id: string) {
  const quiz = await quizRepository.findOne({ filter: { _id: id } });
  if (!quiz) {
    throw ApiError.notFound('Quiz not found');
  }
  return quiz;
}

export async function updateQuiz(id: string, update: UpdateQuizInput) {
  if (update.diplomaId) {
    const diploma = await diplomaRepository.findOne({ filter: { _id: update.diplomaId } });
    if (!diploma) {
      throw ApiError.badRequest('diplomaId does not reference an existing diploma');
    }
  }

  const quiz = await quizRepository.findOneAndUpdate({
    filter: { _id: id },
    update,
    options: { new: true }
  });
  if (!quiz) {
    throw ApiError.notFound('Quiz not found');
  }
  return quiz;
}

export async function deleteQuiz(id: string) {
  const quiz = await quizRepository.findOneAndDelete({ filter: { _id: id } });
  if (!quiz) {
    throw ApiError.notFound('Quiz not found');
  }
  return quiz;
}

/* ------------------------------ User ------------------------------ */

export async function getAllUsers(page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    userRepository.find({ options: { skip, limit, sort: { createdAt: -1 } } }),
    userRepository.count()
  ]);
  return { items, total, page, limit };
}

export async function getUserById(id: string) {
  const user = await userRepository.findOne({ filter: { _id: id } });
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return user;
}

export async function updateUserRole(id: string, role: UserRole) {
  const user = await userRepository.findOneAndUpdate({
    filter: { _id: id },
    update: { role },
    options: { new: true }
  });
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return user;
}

export async function deleteUser(id: string) {
  const user = await userRepository.findOneAndDelete({ filter: { _id: id } });
  if (!user) {
    throw ApiError.notFound('User not found');
  }
  return user;
}