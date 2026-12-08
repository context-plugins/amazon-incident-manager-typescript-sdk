import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRotationsRequest = {
  /**
   * A filter to include rotations in list results based on their common prefix. For example,
   * entering prod returns a list of all rotation names that begin with prod, such as production and
   * prod-1.
   */
  rotationNamePrefix?: string;
  /** A token to start the list. Use this token to get the next set of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this call. The call also returns a token that you can
   * specify in a subsequent call to get the next set of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRotationsRequestSchema: Schema<ListRotationsRequest> = s.object<ListRotationsRequest>(
  {
    rotationNamePrefix: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      rotationNamePrefix: "RotationNamePrefix",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
