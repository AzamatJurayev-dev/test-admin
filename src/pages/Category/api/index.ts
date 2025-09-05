import request from "../../../utils/axiosRequest";
import type { Category, CategoryResponse } from "../types";

export const getCategories = async (): Promise<CategoryResponse> => {
  const response = await request.get("/categories");
  return response.data;
};

export const createCategory = async (data: Category) => {
  const response = await request.post(`/categories`, { data });
  return response.data;
};
export const deleteCategory = async (id: number) => {
  const response = await request.delete(`/categories/${id}`);
  return response.data;
};

export const updateCategory = async (id: number, data: Category) => {
  const response = await request.put(`/categories/${id}`, { data });
  return response.data;
};
