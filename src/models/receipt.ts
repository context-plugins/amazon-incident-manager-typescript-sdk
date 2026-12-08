import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { receiptTypeSchema, type ReceiptType } from "./receipt-type.js";

export type Receipt = {
  /** The Amazon Resource Name (ARN) of the contact channel Incident Manager engaged. */
  contactChannelArn?: string;
  /** The type follows the engagement cycle, SENT, DELIVERED, and READ. */
  receiptType: ReceiptType;
  /** Information provided during the page acknowledgement. */
  receiptInfo?: string;
  /** The time receipt was SENT, DELIVERED, or READ. */
  receiptTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiptSchema: Schema<Receipt> = s.object<Receipt>(
  {
    contactChannelArn: s.optional(s.string()),
    receiptType: receiptTypeSchema,
    receiptInfo: s.optional(s.string()),
    receiptTime: s.dateTime(),
    _keysMap: {
      contactChannelArn: "ContactChannelArn",
      receiptType: "ReceiptType",
      receiptInfo: "ReceiptInfo",
      receiptTime: "ReceiptTime",
    },
  },
  { additionalProperties: s.json() },
);
