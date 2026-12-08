import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventReferenceSchema, type EventReference } from "./event-reference.js";

export type EventSummary = {
  /** The Amazon Resource Name (ARN) of the incident that the event happened during. */
  incidentRecordArn: string;
  /** The timeline event ID. */
  eventId: string;
  /** The timestamp for when the event occurred. */
  eventTime: string;
  /** The timestamp for when the timeline event was last updated. */
  eventUpdatedTime: string;
  /** The type of event. The timeline event must be Custom Event or Note. */
  eventType: string;
  /** A list of references in a TimelineEvent. */
  eventReferences?: EventReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSummarySchema: Schema<EventSummary> = s.object<EventSummary>(
  {
    incidentRecordArn: s.string(),
    eventId: s.string(),
    eventTime: s.string(),
    eventUpdatedTime: s.string(),
    eventType: s.string(),
    eventReferences: s.optional(s.array(s.lazy(() => eventReferenceSchema))),
  },
  { additionalProperties: s.json() },
);
