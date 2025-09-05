import z from "zod";
import type { QuestionResponse } from "../../Questions/types";

export interface TestResponse {
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  category: {
    data: {
      title: string;
    };
  };
  question: QuestionResponse;
}

export const testSchema = z.object({
  title: z.string().nonempty(),
  code: z.string().nonempty(),
  description: z.string().nonempty(),
  duration: z.string().nonempty(),
  testDate: z.string().nonempty(),
  difficulty: z.string().nonempty(),
});

export type TestType = z.infer<typeof testSchema>;
