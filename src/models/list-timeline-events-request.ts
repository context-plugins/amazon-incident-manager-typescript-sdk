import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListTimelineEventsRequest = {
  /** The Amazon Resource Name (ARN) of the incident that includes the timeline event. */
  incidentRecordArn: string;
  /**
   * Filters the timeline events based on the provided conditional values. You can filter timeline
   * events with the following keys: eventReference eventTime eventType Note the following when
   * deciding how to use Filters: If you don't specify a Filter, the response includes all timeline
   * events. If you specify more than one filter in a single request, the response returns timeline
   * events that match all filters. If you specify a filter with more than one value, the response
   * returns timeline events that match any of the values provided.
   */
  filters?: Filter[];
  /** Sort timeline events by the specified key value pair. */
  sortBy?: string;
  /** Sorts the order of timeline events by the value specified in the sortBy field. */
  sortOrder?: string;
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

export const listTimelineEventsRequestSchema: Schema<ListTimelineEventsRequest> =
  s.object<ListTimelineEventsRequest>(
    {
      incidentRecordArn: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      sortBy: s.optional(s.string()),
      sortOrder: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
