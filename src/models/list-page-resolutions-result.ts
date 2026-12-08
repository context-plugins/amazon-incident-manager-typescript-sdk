import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolutionContactSchema, type ResolutionContact } from "./resolution-contact.js";

export type ListPageResolutionsResult = {
  /**
   * The token for the next set of items to return. Use this token to get the next set of results.
   */
  nextToken?: string;
  /** Information about the resolution for an engagement. */
  pageResolutions: ResolutionContact[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPageResolutionsResultSchema: Schema<ListPageResolutionsResult> =
  s.object<ListPageResolutionsResult>(
    {
      nextToken: s.optional(s.string()),
      pageResolutions: s.array(s.lazy(() => resolutionContactSchema)),
      _keysMap: {
        nextToken: "NextToken",
        pageResolutions: "PageResolutions",
      },
    },
    { additionalProperties: s.json() },
  );
