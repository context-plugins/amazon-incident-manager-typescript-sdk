import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { handOffTimeSchema, type HandOffTime } from "./hand-off-time.js";

export type MonthlySetting = {
  /** The day of the month when monthly recurring on-call rotations begin. */
  dayOfMonth: number;
  handOffTime: HandOffTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlySettingSchema: Schema<MonthlySetting> = s.object<MonthlySetting>(
  {
    dayOfMonth: s.int(),
    handOffTime: handOffTimeSchema,
    _keysMap: {
      dayOfMonth: "DayOfMonth",
      handOffTime: "HandOffTime",
    },
  },
  { additionalProperties: s.json() },
);
