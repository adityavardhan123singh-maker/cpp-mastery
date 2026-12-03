import { INTERVIEW_CPP_QA, type InterviewQA } from './interviewCppQs';
import { INTERVIEW_PYTHON_QA } from './interviewPythonQs';

export type { InterviewQA };

export const INTERVIEW_QA_BY_CHAPTER: Record<string, InterviewQA[]> = {
  ...INTERVIEW_CPP_QA,
  ...INTERVIEW_PYTHON_QA,
};

export function getInterviewQAs(chapterId: string): InterviewQA[] {
  return INTERVIEW_QA_BY_CHAPTER[chapterId] ?? [];
}
