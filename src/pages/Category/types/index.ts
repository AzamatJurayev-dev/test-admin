import z from "zod";

export const CategorySchema = z.object({
  title: z.string(),
  description: z.string(),
});

export type Category = z.infer<typeof CategorySchema>;

export interface CategoryResponse {
  data: {
    id: number;
    title: string;
    description: string;
  }[];
}
export interface CategoryType {
  id: number;
  title: string;
  description: string;
}
