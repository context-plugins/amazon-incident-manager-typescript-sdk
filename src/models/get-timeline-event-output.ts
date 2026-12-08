import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timelineEventSchema, type TimelineEvent } from "./timeline-event.js";

export type GetTimelineEventOutput = {
  event: TimelineEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTimelineEventOutputSchema: Schema<GetTimelineEventOutput> = s.object<GetTimelineEventOutput>(
  {
    event: timelineEventSchema,
  },
  { additionalProperties: s.json() },
);
