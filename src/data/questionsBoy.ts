import { CustomQuestionItem, QuizQuestion, SubjectId } from '../types';
import { getBoyMathBank } from './banks/boyMath';
import { getBoyVietnameseBank } from './banks/boyVietnamese';
import { getBoyEnglishBank } from './banks/boyEnglish';
import { getBoyLogicBank } from './banks/boyLogic';
import { getBoyLifeSkillsBank } from './banks/boyLifeSkills';
import { pickFreshQuestions } from './banks/utils';

export function getBoyBank(subject: SubjectId, customQuestions: CustomQuestionItem[] = []): QuizQuestion[] {
  const custom = customQuestions.filter((q) => q.targetTrack === 'grade3' && q.subject === subject);
  let base: QuizQuestion[];
  switch (subject) {
    case 'math':
      base = getBoyMathBank();
      break;
    case 'vietnamese':
      base = getBoyVietnameseBank();
      break;
    case 'english':
      base = getBoyEnglishBank();
      break;
    case 'logic':
      base = getBoyLogicBank();
      break;
    case 'lifeskills':
      base = getBoyLifeSkillsBank();
      break;
  }
  return custom.length > 0 ? [...custom, ...base] : base;
}

export function getBoyBankCount(subject: SubjectId, customQuestions: CustomQuestionItem[] = []): number {
  return getBoyBank(subject, customQuestions).length;
}

export function getBoyQuestions(
  subject: SubjectId,
  count = 20,
  customQuestions: CustomQuestionItem[] = []
): QuizQuestion[] {
  const safeCount = Math.max(5, Math.min(30, count));
  const custom = customQuestions.filter((q) => q.targetTrack === 'grade3' && q.subject === subject);
  const base = getBoyBank(subject);
  if (custom.length > 0) {
    const pickedCustom = custom.slice(0, Math.min(custom.length, Math.ceil(safeCount / 3)));
    const remaining = Math.max(0, safeCount - pickedCustom.length);
    const fromBase = remaining > 0 ? pickFreshQuestions(`boy_${subject}`, base, remaining) : [];
    return [...pickedCustom, ...fromBase].slice(0, safeCount);
  }
  return pickFreshQuestions(`boy_${subject}`, base, safeCount);
}

export function getBoyWeeklyExam(customQuestions: CustomQuestionItem[] = []): QuizQuestion[] {
  const subjects: SubjectId[] = ['math', 'vietnamese', 'english', 'logic', 'lifeskills'];
  return subjects.flatMap((s) => getBoyQuestions(s, 3, customQuestions));
}
