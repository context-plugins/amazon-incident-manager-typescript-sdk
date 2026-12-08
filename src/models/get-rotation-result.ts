import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrenceSettingsSchema, type RecurrenceSettings } from "./recurrence-settings.js";

export type GetRotationResult = {
  /** The Amazon Resource Name (ARN) of the on-call rotation. */
  rotationArn: string;
  /** The name of the on-call rotation. */
  name: string;
  /** The Amazon Resource Names (ARNs) of the contacts assigned to the on-call rotation team. */
  contactIds: string[];
  /** The specified start time for the on-call rotation. */
  startTime: Date;
  /**
   * The time zone that the rotation’s activity is based on, in Internet Assigned Numbers Authority
   * (IANA) format.
   */
  timeZoneId: string;
  recurrence: RecurrenceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRotationResultSchema: Schema<GetRotationResult> = s.object<GetRotationResult>(
  {
    rotationArn: s.string(),
    name: s.string(),
    contactIds: s.array(s.string()),
    startTime: s.dateTime(),
    timeZoneId: s.string(),
    recurrence: recurrenceSettingsSchema,
    _keysMap: {
      rotationArn: "RotationArn",
      name: "Name",
      contactIds: "ContactIds",
      startTime: "StartTime",
      timeZoneId: "TimeZoneId",
      recurrence: "Recurrence",
    },
  },
  { additionalProperties: s.json() },
);
