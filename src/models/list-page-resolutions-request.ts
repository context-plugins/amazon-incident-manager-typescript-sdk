import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPageResolutionsRequest = {
  /** A token to start the list. Use this token to get the next set of results. */
  nextToken?: string;
  /** The Amazon Resource Name (ARN) of the contact engaged for the incident. */
  pageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPageResolutionsRequestSchema: Schema<ListPageResolutionsRequest> =
  s.object<ListPageResolutionsRequest>(
    {
      nextToken: s.optional(s.string()),
      pageId: s.string(),
      _keysMap: {
        nextToken: "NextToken",
        pageId: "PageId",
      },
    },
    { additionalProperties: s.json() },
  );
