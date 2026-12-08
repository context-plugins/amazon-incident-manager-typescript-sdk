import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPageReceiptsRequest = {
  /** The Amazon Resource Name (ARN) of the engagement to a specific contact channel. */
  pageId: string;
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** The maximum number of acknowledgements per page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPageReceiptsRequestSchema: Schema<ListPageReceiptsRequest> =
  s.object<ListPageReceiptsRequest>(
    {
      pageId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        pageId: "PageId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
