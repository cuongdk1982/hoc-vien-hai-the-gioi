import { QuizQuestion, SubjectId } from '../types';
import { getBoyMathBank } from './banks/boyMath';
import { getBoyVietnameseBank } from './banks/boyVietnamese';
import { getBoyEnglishBank } from './banks/boyEnglish';
import { getBoyLogicBank } from './banks/boyLogic';
import { pickFreshQuestions } from './banks/utils';

export function getBoyBank(subject: SubjectId): QuizQuestion[] {
  switch (subject) {
    case 'math':
      return getBoyMathBank();
    case 'vietnamese':
      return getBoyVietnameseBank();
    case 'english':
      return getBoyEnglishBank();
    case 'logic':
      return getBoyLogicBank();
  }
}

export function getBoyBankCount(subject: SubjectId): number {
  return getBoyBank(subject).length;
}

export function getBoyQuestions(subject: SubjectId, count = 20): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  const pool = getBoyBank(subject);
  return pickFreshQuestions(`boy_${subject}`, pool, safeCount);
}
