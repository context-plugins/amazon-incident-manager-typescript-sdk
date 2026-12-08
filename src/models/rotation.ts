import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrenceSettingsSchema, type RecurrenceSettings } from "./recurrence-settings.js";

export type Rotation = {
  /** The Amazon Resource Name (ARN) of the rotation. */
  rotationArn: string;
  /** The name of the rotation. */
  name: string;
  /** The Amazon Resource Names (ARNs) of the contacts assigned to the rotation team. */
  contactIds?: string[];
  /** The date and time the rotation becomes active. */
  startTime?: Date;
  /**
   * The time zone the rotation’s activity is based on, in Internet Assigned Numbers Authority
   * (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul".
   */
  timeZoneId?: string;
  recurrence?: RecurrenceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotationSchema: Schema<Rotation> = s.object<Rotation>(
  {
    rotationArn: s.string(),
    name: s.string(),
    contactIds: s.optional(s.array(s.string())),
    startTime: s.optional(s.dateTime()),
    timeZoneId: s.optional(s.string()),
    recurrence: s.optional(s.lazy(() => recurrenceSettingsSchema)),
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
