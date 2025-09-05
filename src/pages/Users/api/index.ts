import request from "../../../utils/axiosRequest";
import type { UserType } from "../types";

export const getUsers = async (): Promise<UserType[]> => {
  const response = await request.get(`users`);
  return response.data;
};
