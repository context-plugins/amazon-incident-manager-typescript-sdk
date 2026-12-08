import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventReferenceSchema, type EventReference } from "./event-reference.js";

export type CreateTimelineEventRequest = {
  /** A token that ensures that a client calls the action only once with the specified details. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the incident record that the action adds the incident to. */
  incidentRecordArn: string;
  /** The timestamp for when the event occurred. */
  eventTime: string;
  /**
   * The type of event. You can create timeline events of type Custom Event and Note. To make a
   * Note-type event appear on the Incident notes panel in the console, specify eventType as Noteand
   * enter the Amazon Resource Name (ARN) of the incident as the value for eventReference.
   */
  eventType: string;
  /** A short description of the event. */
  eventData: string;
  /**
   * Adds one or more references to the TimelineEvent. A reference is an Amazon Web Services
   * resource involved or associated with the incident. To specify a reference, enter its Amazon
   * Resource Name (ARN). You can also specify a related item associated with a resource. For
   * example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You
   * can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related
   * item.
   */
  eventReferences?: EventReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTimelineEventRequestSchema: Schema<CreateTimelineEventRequest> =
  s.object<CreateTimelineEventRequest>(
    {
      clientToken: s.optional(s.string()),
      incidentRecordArn: s.string(),
      eventTime: s.string(),
      eventType: s.string(),
      eventData: s.string(),
      eventReferences: s.optional(s.array(s.lazy(() => eventReferenceSchema))),
    },
    { additionalProperties: s.json() },
  );
