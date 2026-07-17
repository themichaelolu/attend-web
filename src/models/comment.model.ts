import { z } from "zod";
import { CommentSchema } from "./comment.schema";

export type Comment = z.infer<typeof CommentSchema>;
