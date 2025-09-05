import request from "../../../utils/axiosRequest";
import type { Question, QuestionResponse } from "../types";

export const createQuestion = async (data: Question) => {
  const response = await request.post(`/questions`, { data });
  return response.data;
};

export const getQuestions = async ({
  page,
  pageSize,
  depId,
  level,
  title,
}: {
  page?: number;
  pageSize?: number;
  depId?: string | number;
  level?: string;
  title?: string;
}): Promise<QuestionResponse> => {
  const response = await request.get("/questions", {
    params: {
      populate: "*",
      ...(page ? { "pagination[page]": page } : {}),
      ...(pageSize ? { "pagination[pageSize]": pageSize } : {}),
      ...(depId ? { "filters[category][id][$eq]": depId } : {}),
      ...(title ? { "filters[question_text][$containsi]": title } : {}),
      ...(level ? { "filters[level][$eq]": level } : {}),
    },
  });
  return response.data;
};

export const deleteQuestion = async (id: number) => {
  const response = await request.delete(`/questions/${id}`);
  return response.data;
};
// export const deleteQuestions = async (ids: number[]) => {
//   const response = await request.post("/questions/delete-many", {
//     ids,
//   });
//   return response.data;
// };

export const updateQuestion = async (id: number, data: Question) => {
  const response = await request.put(`/questions/${id}`, { data });
  return response.data;
};
