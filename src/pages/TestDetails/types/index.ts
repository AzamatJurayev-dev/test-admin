import z from "zod";
import type { QuestionResponse } from "../../Questions/types";

export interface Test {
  id: number;
  title: string;
  description: string;
  code: string;
  duration: string;
  testDate: string;
  status: boolean;
  category: {
    data: {
      id: number;
      title: string;
    };
  };
  testSize: number;
  difficulty: string;
  questions: QuestionResponse;
}

export const testSchema = z.object({
  questions: z.array(z.number()),
});

export type TestType = z.infer<typeof testSchema>;

export interface TestTypeQuestions {
    title: string;
    description: string;
    duration: string;
    testDate: string;
    difficulty: string;
    category: {
        data: {
        title: string;
        };
    };
    questions: QuestionResponse;
}
    