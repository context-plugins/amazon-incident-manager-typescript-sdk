import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { handOffTimeSchema, type HandOffTime } from "./hand-off-time.js";
import { monthlySettingSchema, type MonthlySetting } from "./monthly-setting.js";
import { weeklySettingSchema, type WeeklySetting } from "./weekly-setting.js";

export type RecurrenceSettings = {
  /** Information about on-call rotations that recur monthly. */
  monthlySettings?: MonthlySetting[];
  /** Information about on-call rotations that recur weekly. */
  weeklySettings?: WeeklySetting[];
  /** Information about on-call rotations that recur daily. */
  dailySettings?: HandOffTime[];
  /**
   * The number of contacts, or shift team members designated to be on call concurrently during a
   * shift. For example, in an on-call schedule that contains ten contacts, a value of 2 designates
   * that two of them are on call at any given time.
   */
  numberOfOnCalls: number;
  /** Information about the days of the week that the on-call rotation coverage includes. */
  shiftCoverages?: Record<string, unknown>;
  /** The number of days, weeks, or months a single rotation lasts. */
  recurrenceMultiplier: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurrenceSettingsSchema: Schema<RecurrenceSettings> = s.object<RecurrenceSettings>(
  {
    monthlySettings: s.optional(s.array(s.lazy(() => monthlySettingSchema))),
    weeklySettings: s.optional(s.array(s.lazy(() => weeklySettingSchema))),
    dailySettings: s.optional(s.array(s.lazy(() => handOffTimeSchema))),
    numberOfOnCalls: s.int(),
    shiftCoverages: s.optional(s.record(s.string(), s.unknown())),
    recurrenceMultiplier: s.int(),
    _keysMap: {
      monthlySettings: "MonthlySettings",
      weeklySettings: "WeeklySettings",
      dailySettings: "DailySettings",
      numberOfOnCalls: "NumberOfOnCalls",
      shiftCoverages: "ShiftCoverages",
      recurrenceMultiplier: "RecurrenceMultiplier",
    },
  },
  { additionalProperties: s.json() },
);
