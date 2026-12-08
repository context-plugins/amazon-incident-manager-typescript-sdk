import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayOfWeekSchema, type DayOfWeek } from "./day-of-week.js";
import { handOffTimeSchema, type HandOffTime } from "./hand-off-time.js";

export type WeeklySetting = {
  /** The day of the week when weekly recurring on-call shift rotations begins. */
  dayOfWeek: DayOfWeek;
  handOffTime: HandOffTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weeklySettingSchema: Schema<WeeklySetting> = s.object<WeeklySetting>(
  {
    dayOfWeek: dayOfWeekSchema,
    handOffTime: handOffTimeSchema,
    _keysMap: {
      dayOfWeek: "DayOfWeek",
      handOffTime: "HandOffTime",
    },
  },
  { additionalProperties: s.json() },
);
