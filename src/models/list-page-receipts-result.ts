import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { receiptSchema, type Receipt } from "./receipt.js";

export type ListPageReceiptsResult = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** A list of each acknowledgement. */
  receipts?: Receipt[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPageReceiptsResultSchema: Schema<ListPageReceiptsResult> = s.object<ListPageReceiptsResult>(
  {
    nextToken: s.optional(s.string()),
    receipts: s.optional(s.array(s.lazy(() => receiptSchema))),
    _keysMap: {
      nextToken: "NextToken",
      receipts: "Receipts",
    },
  },
  { additionalProperties: s.json() },
);
