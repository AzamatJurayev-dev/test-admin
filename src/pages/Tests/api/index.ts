import request from "../../../utils/axiosRequest";
import type { TestResponse } from "../types";

export const getTests = async ({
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
}): Promise<TestResponse> => {
  const response = await request.get(`tests`, {
    params: {
      populate: "*",
      ...(page ? { "pagination[page]": page } : {}),
      ...(pageSize ? { "pagination[pageSize]": pageSize } : {}),
      ...(depId ? { "filters[category][id][$eq]": depId } : {}),
      ...(title ? { "filters[title][$containsi]": title } : {}),
      ...(level ? { "filters[difficulty][$eq]": level } : {}),
    },
  });
  return response.data;
};

export const deleteTest = async (id: number) => {
  const response = await request.delete(`/tests/${id}`);
  return response.data;
};

export const updateQuestionStatus = async (id: number, status: boolean) => {
  const response = await request.put(`/tests/${id}`, {
    data: {
      status: status,
    },
  });
  return response.data;
};
