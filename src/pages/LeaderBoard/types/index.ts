import type { TestResponse } from "../../Tests/types";
import type { UserType } from "../../Users/types";

export interface ResultResponse {
  data: ResultType[];
}
export interface ResultType {
  id: number;
  user: { data: UserType };
  test: TestResponse;
  totalPoint: number;
}
