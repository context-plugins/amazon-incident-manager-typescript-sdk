import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSummarySchema, type EventSummary } from "./event-summary.js";

export type ListTimelineEventsOutput = {
  /** Details about each event that occurred during the incident. */
  eventSummaries: EventSummary[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTimelineEventsOutputSchema: Schema<ListTimelineEventsOutput> =
  s.object<ListTimelineEventsOutput>(
    {
      eventSummaries: s.array(s.lazy(() => eventSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
