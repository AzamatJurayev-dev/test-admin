import axios from "axios";
import type { LoginType, RegiterType } from "../types";
const baseurl = import.meta.env.VITE_BASE_URL;

export const RegisterUser = async (data: RegiterType) => {
  const response = await axios.post(`${baseurl}/auth/local/register`, data);
  return response.data;
};
export const loginUser = async (data: LoginType) => {
  const response = await axios.post(`${baseurl}/auth/local`, data);
  return response.data;
};
