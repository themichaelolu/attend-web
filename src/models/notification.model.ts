import { z } from "zod";
import { NotificationKindSchema, NotificationSchema } from "./notification.schema";

export type NotificationKind = z.infer<typeof NotificationKindSchema>;
export type Notification = z.infer<typeof NotificationSchema>;
