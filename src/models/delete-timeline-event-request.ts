import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTimelineEventRequest = {
  /** The Amazon Resource Name (ARN) of the incident that includes the timeline event. */
  incidentRecordArn: string;
  /** The ID of the event to update. You can use ListTimelineEvents to find an event's ID. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTimelineEventRequestSchema: Schema<DeleteTimelineEventRequest> =
  s.object<DeleteTimelineEventRequest>(
    {
      incidentRecordArn: s.string(),
      eventId: s.string(),
    },
    { additionalProperties: s.json() },
  );
