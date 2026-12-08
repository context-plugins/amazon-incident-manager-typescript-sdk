import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageSchema, type Page } from "./page.js";

export type ListPagesByEngagementResult = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** The list of engagements to contact channels. */
  pages: Page[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPagesByEngagementResultSchema: Schema<ListPagesByEngagementResult> =
  s.object<ListPagesByEngagementResult>(
    {
      nextToken: s.optional(s.string()),
      pages: s.array(s.lazy(() => pageSchema)),
      _keysMap: {
        nextToken: "NextToken",
        pages: "Pages",
      },
    },
    { additionalProperties: s.json() },
  );
