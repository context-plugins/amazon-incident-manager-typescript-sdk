import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePoliciesRequest = {
  /** The maximum number of resource policies to display for each page of results. */
  maxResults?: number;
  /**
   * The pagination token for the next set of items to return. (You received this token from a
   * previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePoliciesRequestSchema: Schema<GetResourcePoliciesRequest> =
  s.object<GetResourcePoliciesRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
