import { QuizQuestion, SubjectId } from '../types';
import { getGirlMathBank } from './banks/girlMath';
import { getGirlVietnameseBank } from './banks/girlVietnamese';
import { getGirlEnglishBank } from './banks/girlEnglish';
import { getGirlLogicBank } from './banks/girlLogic';
import { pickFreshQuestions } from './banks/utils';

export function getGirlBank(subject: SubjectId): QuizQuestion[] {
  switch (subject) {
    case 'math':
      return getGirlMathBank();
    case 'vietnamese':
      return getGirlVietnameseBank();
    case 'english':
      return getGirlEnglishBank();
    case 'logic':
      return getGirlLogicBank();
  }
}

export function getGirlBankCount(subject: SubjectId): number {
  return getGirlBank(subject).length;
}

export function getGirlQuestions(subject: SubjectId, count = 20): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  const pool = getGirlBank(subject);
  return pickFreshQuestions(`girl_${subject}`, pool, safeCount);
}
