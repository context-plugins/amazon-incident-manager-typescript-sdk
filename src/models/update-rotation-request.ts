import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrenceSettingsSchema, type RecurrenceSettings } from "./recurrence-settings.js";

export type UpdateRotationRequest = {
  /** The Amazon Resource Name (ARN) of the rotation to update. */
  rotationId: string;
  /**
   * The Amazon Resource Names (ARNs) of the contacts to include in the updated rotation. Only the
   * PERSONAL contact type is supported. The contact types ESCALATION and ONCALL_SCHEDULE are not
   * supported for this operation. The order in which you list the contacts is their shift order in
   * the rotation schedule.
   */
  contactIds?: string[];
  /** The date and time the rotation goes into effect. */
  startTime?: Date;
  /**
   * The time zone to base the updated rotation’s activity on, in Internet Assigned Numbers
   * Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more
   * information, see the Time Zone Database on the IANA website. Designators for time zones that
   * don’t support Daylight Savings Time Rules, such as Pacific Standard Time (PST), aren't
   * supported.
   */
  timeZoneId?: string;
  recurrence: RecurrenceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRotationRequestSchema: Schema<UpdateRotationRequest> = s.object<UpdateRotationRequest>(
  {
    rotationId: s.string(),
    contactIds: s.optional(s.array(s.string())),
    startTime: s.optional(s.dateTime()),
    timeZoneId: s.optional(s.string()),
    recurrence: recurrenceSettingsSchema,
    _keysMap: {
      rotationId: "RotationId",
      contactIds: "ContactIds",
      startTime: "StartTime",
      timeZoneId: "TimeZoneId",
      recurrence: "Recurrence",
    },
  },
  { additionalProperties: s.json() },
);
