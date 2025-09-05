import z from "zod";

export const QuestionSchema = z.object({
  question_text: z
    .string()
    .min(3, "Savol kamida 3 ta belgidan iborat bo‘lishi kerak"),
  point: z.string().min(1, "Ball 1 dan kam bo‘lmasligi kerak"),
  category: z.number(),
  level: z.string().optional(),
});

export type Question = z.infer<typeof QuestionSchema>;

export interface QuestionResponse {
  data: QuestionAttribute[];
  meta: {
    pagination: {
      page: number;
      pageCount: number;
      pageSize: number;
      total: number;
    };
  };
}
export interface QuestionAttribute {
  id: number;
  question_text: string;
  options: OptionsType[];
  point: string;
  correctAnswer: number;
  level: string;
  category: {
    data: {
      id: number;
      title: string;
      description: string;
    };
  };
}
export interface OptionsType {
  id: number;
  text: string;
}
