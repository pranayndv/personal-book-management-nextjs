export  interface Items{
    id: string;
    title: string;
    author: string;
    tags: string;
    status: "WANT_TO_READ" | "READING" | "COMPLETED";
    user: string;

}

export  interface BookStatistics{
    totalBooks:string;
          wantToRead: string;
          reading: string;
          completed : string;
          readingProgress: string;

}


import { z } from "zod";

export const BookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  tags: z.array(z.string()),
  status: z.enum(["WANT_TO_READ", "READING", "COMPLETED"]),

});

export type BookType = z.infer<typeof BookSchema>;
