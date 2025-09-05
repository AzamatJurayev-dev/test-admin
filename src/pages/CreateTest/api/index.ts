import request from "../../../utils/axiosRequest";
import type { TestType } from "../types";

export const createTest = async (data: TestType) => {
  const response = await request.post(`tests`, { data });
  return response.data;
};

export const updateTest = async (id: number, data: TestType) => {
  const response = await request.put(`/tests/${id}`, { data });
  return response.data;
};
