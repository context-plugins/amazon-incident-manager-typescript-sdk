import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePageRequest = {
  /** The ID of the engagement to a contact channel. */
  pageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePageRequestSchema: Schema<DescribePageRequest> = s.object<DescribePageRequest>(
  {
    pageId: s.string(),
    _keysMap: {
      pageId: "PageId",
    },
  },
  { additionalProperties: s.json() },
);
