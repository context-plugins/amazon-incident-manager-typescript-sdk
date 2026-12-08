import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type follows the engagement cycle, SENT, DELIVERED, and READ. */
export const ReceiptType = {
  Delivered: "DELIVERED",
  Error: "ERROR",
  Read: "READ",
  Sent: "SENT",
  Stop: "STOP",
} as const;
export type ReceiptType = (typeof ReceiptType)[keyof typeof ReceiptType] | (string & {});

export const receiptTypeSchema: EnumSchema<ReceiptType> = s.enumOf<ReceiptType>(ReceiptType);
