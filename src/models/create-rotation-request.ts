import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrenceSettingsSchema, type RecurrenceSettings } from "./recurrence-settings.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRotationRequest = {
  /** The name of the rotation. */
  name: string;
  /**
   * The Amazon Resource Names (ARNs) of the contacts to add to the rotation. Only the PERSONAL
   * contact type is supported. The contact types ESCALATION and ONCALL_SCHEDULE are not supported
   * for this operation. The order that you list the contacts in is their shift order in the
   * rotation schedule. To change the order of the contact's shifts, use the UpdateRotation
   * operation.
   */
  contactIds: string[];
  /** The date and time that the rotation goes into effect. */
  startTime?: Date;
  /**
   * The time zone to base the rotation’s activity on in Internet Assigned Numbers Authority (IANA)
   * format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". For more information, see
   * the Time Zone Database on the IANA website. Designators for time zones that don’t support
   * Daylight Savings Time rules, such as Pacific Standard Time (PST), are not supported.
   */
  timeZoneId: string;
  recurrence: RecurrenceSettings;
  /**
   * Optional metadata to assign to the rotation. Tags enable you to categorize a resource in
   * different ways, such as by purpose, owner, or environment. For more information, see Tagging
   * Incident Manager resources in the Incident Manager User Guide.
   */
  tags?: Tag[];
  /** A token that ensures that the operation is called only once with the specified details. */
  idempotencyToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRotationRequestSchema: Schema<CreateRotationRequest> = s.object<CreateRotationRequest>(
  {
    name: s.string(),
    contactIds: s.array(s.string()),
    startTime: s.optional(s.dateTime()),
    timeZoneId: s.string(),
    recurrence: recurrenceSettingsSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    idempotencyToken: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      contactIds: "ContactIds",
      startTime: "StartTime",
      timeZoneId: "TimeZoneId",
      recurrence: "Recurrence",
      tags: "Tags",
      idempotencyToken: "IdempotencyToken",
    },
  },
  { additionalProperties: s.json() },
);
