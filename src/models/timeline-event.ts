import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventReferenceSchema, type EventReference } from "./event-reference.js";

export type TimelineEvent = {
  /** The Amazon Resource Name (ARN) of the incident that the event occurred during. */
  incidentRecordArn: string;
  /** The ID of the timeline event. */
  eventId: string;
  /** The timestamp for when the event occurred. */
  eventTime: string;
  /** The timestamp for when the timeline event was last updated. */
  eventUpdatedTime: string;
  /**
   * The type of event that occurred. Currently Incident Manager supports only the Custom Event and
   * Note types.
   */
  eventType: string;
  /** A short description of the event. */
  eventData: string;
  /** A list of references in a TimelineEvent. */
  eventReferences?: EventReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timelineEventSchema: Schema<TimelineEvent> = s.object<TimelineEvent>(
  {
    incidentRecordArn: s.string(),
    eventId: s.string(),
    eventTime: s.string(),
    eventUpdatedTime: s.string(),
    eventType: s.string(),
    eventData: s.string(),
    eventReferences: s.optional(s.array(s.lazy(() => eventReferenceSchema))),
  },
  { additionalProperties: s.json() },
);
