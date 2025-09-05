import request from "../../../utils/axiosRequest";
import type { Test, TestType } from "../types";

export const getTestDetails = async (id: string | number): Promise<Test> => {
  const response = await request.get(`/tests/${id}`, {
    params: {
      populate: {
        questions: { populate: "*" },
      },
    },
  });
  return response.data.data;
};

export const deleteTestQuestion = async (id: number, qId: number) => {
  const response = await request.put(`/tests/${id}`, {
    data: {
      questions: {
        disconnect: [qId],
      },
    },
  });
  return response.data;
};
export const addTestQuestion = async (id: number, qId: number) => {
  const response = await request.put(`/tests/${id}`, {
    data: {
      questions: {
        connect: [qId],
      },
    },
  });
  return response.data;
};

export const updateTest = async (id: number, data: TestType) => {
  const response = await request.put(`/tests/${id}`, { data });
  return response.data;
};
