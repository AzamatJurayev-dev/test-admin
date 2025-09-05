import request from "../../../utils/axiosRequest";
import type { ResultResponse } from "../types";

export const getResultsAll = async (): Promise<ResultResponse> => {
  const response = await request.get(`/results`, {
    params: {
      populate: {
        user: true,
        test: true,
      },
    },
  });
  return response.data;
};
