import type { QuestionResponse } from "../../Questions/types";

export interface Test {
  id: number;
  title: string;
  description: string;
  code: string;
  duration: string;
  testDate: string;
  status: boolean;
  difficulty: string;
  questions: QuestionResponse;
}
export interface TestResponse {
  data: Test[];
  meta: {
    pagination: {
      page: number;
      pageCount: number;
      pageSize: number;
      total: number;
    };
  };
}
