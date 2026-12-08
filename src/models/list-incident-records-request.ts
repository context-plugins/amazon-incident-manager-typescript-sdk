import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListIncidentRecordsRequest = {
  /**
   * Filters the list of incident records you want to search through. You can filter on the
   * following keys: creationTime impact status createdBy Note the following when when you use
   * Filters: If you don't specify a Filter, the response includes all incident records. If you
   * specify more than one filter in a single request, the response returns incident records that
   * match all filters. If you specify a filter with more than one value, the response returns
   * incident records that match any of the values provided.
   */
  filters?: Filter[];
  /** The maximum number of results per page. */
  maxResults?: number;
  /**
   * The pagination token for the next set of items to return. (You received this token from a
   * previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIncidentRecordsRequestSchema: Schema<ListIncidentRecordsRequest> =
  s.object<ListIncidentRecordsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
