import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventReferenceSchema, type EventReference } from "./event-reference.js";

export type UpdateTimelineEventRequest = {
  /**
   * A token that ensures that a client calls the operation only once with the specified details.
   */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the incident that includes the timeline event. */
  incidentRecordArn: string;
  /** The ID of the event to update. You can use ListTimelineEvents to find an event's ID. */
  eventId: string;
  /** The timestamp for when the event occurred. */
  eventTime?: string;
  /** The type of event. You can update events of type Custom Event and Note. */
  eventType?: string;
  /** A short description of the event. */
  eventData?: string;
  /**
   * Updates all existing references in a TimelineEvent. A reference is an Amazon Web Services
   * resource involved or associated with the incident. To specify a reference, enter its Amazon
   * Resource Name (ARN). You can also specify a related item associated with that resource. For
   * example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can
   * also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.
   * This update action overrides all existing references. If you want to keep existing references,
   * you must specify them in the call. If you do
   */
  eventReferences?: EventReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTimelineEventRequestSchema: Schema<UpdateTimelineEventRequest> =
  s.object<UpdateTimelineEventRequest>(
    {
      clientToken: s.optional(s.string()),
      incidentRecordArn: s.string(),
      eventId: s.string(),
      eventTime: s.optional(s.string()),
      eventType: s.optional(s.string()),
      eventData: s.optional(s.string()),
      eventReferences: s.optional(s.array(s.lazy(() => eventReferenceSchema))),
    },
    { additionalProperties: s.json() },
  );
