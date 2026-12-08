import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HandOffTime = {
  /** The hour when an on-call rotation shift begins or ends. */
  hourOfDay: number;
  /** The minute when an on-call rotation shift begins or ends. */
  minuteOfHour: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const handOffTimeSchema: Schema<HandOffTime> = s.object<HandOffTime>(
  {
    hourOfDay: s.int(),
    minuteOfHour: s.int(),
    _keysMap: {
      hourOfDay: "HourOfDay",
      minuteOfHour: "MinuteOfHour",
    },
  },
  { additionalProperties: s.json() },
);
