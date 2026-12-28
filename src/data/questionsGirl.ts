import { CustomQuestionItem, QuizQuestion, SubjectId } from '../types';
import { getGirlMathBank } from './banks/girlMath';
import { getGirlVietnameseBank } from './banks/girlVietnamese';
import { getGirlEnglishBank } from './banks/girlEnglish';
import { getGirlLogicBank } from './banks/girlLogic';
import { getGirlLifeSkillsBank } from './banks/girlLifeSkills';
import { pickFreshQuestions } from './banks/utils';

export function getGirlBank(subject: SubjectId, customQuestions: CustomQuestionItem[] = []): QuizQuestion[] {
  const custom = customQuestions.filter((q) => q.targetTrack === 'age6' && q.subject === subject);
  let base: QuizQuestion[];
  switch (subject) {
    case 'math':
      base = getGirlMathBank();
      break;
    case 'vietnamese':
      base = getGirlVietnameseBank();
      break;
    case 'english':
      base = getGirlEnglishBank();
      break;
    case 'logic':
      base = getGirlLogicBank();
      break;
    case 'lifeskills':
      base = getGirlLifeSkillsBank();
      break;
  }
  return custom.length > 0 ? [...custom, ...base] : base;
}

export function getGirlBankCount(subject: SubjectId, customQuestions: CustomQuestionItem[] = []): number {
  return getGirlBank(subject, customQuestions).length;
}

export function getGirlQuestions(
  subject: SubjectId,
  count = 20,
  customQuestions: CustomQuestionItem[] = []
): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  const custom = customQuestions.filter((q) => q.targetTrack === 'age6' && q.subject === subject);
  const base = getGirlBank(subject);
  if (custom.length > 0) {
    const pickedCustom = custom.slice(0, Math.min(custom.length, Math.ceil(safeCount / 3)));
    const remaining = Math.max(0, safeCount - pickedCustom.length);
    const fromBase = remaining > 0 ? pickFreshQuestions(`girl_${subject}`, base, remaining) : [];
    return [...pickedCustom, ...fromBase].slice(0, safeCount);
  }
  return pickFreshQuestions(`girl_${subject}`, base, safeCount);
}

export function getGirlWeeklyExam(customQuestions: CustomQuestionItem[] = []): QuizQuestion[] {
  const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];
  return subjects.flatMap((s) => getGirlQuestions(s, 3, customQuestions));
}
