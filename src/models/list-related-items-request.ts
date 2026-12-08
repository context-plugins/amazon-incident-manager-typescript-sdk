import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRelatedItemsRequest = {
  /** The Amazon Resource Name (ARN) of the incident record containing the listed related items. */
  incidentRecordArn: string;
  /** The maximum number of related items per page. */
  maxResults?: number;
  /**
   * The pagination token for the next set of items to return. (You received this token from a
   * previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRelatedItemsRequestSchema: Schema<ListRelatedItemsRequest> =
  s.object<ListRelatedItemsRequest>(
    {
      incidentRecordArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
