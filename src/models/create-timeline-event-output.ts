import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTimelineEventOutput = {
  /** The ARN of the incident record that you added the event to. */
  incidentRecordArn: string;
  /** The ID of the event for easy reference later. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTimelineEventOutputSchema: Schema<CreateTimelineEventOutput> =
  s.object<CreateTimelineEventOutput>(
    {
      incidentRecordArn: s.string(),
      eventId: s.string(),
    },
    { additionalProperties: s.json() },
  );
