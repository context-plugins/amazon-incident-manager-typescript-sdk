import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewOverrideSchema, type PreviewOverride } from "./preview-override.js";
import { recurrenceSettingsSchema, type RecurrenceSettings } from "./recurrence-settings.js";

export type ListPreviewRotationShiftsRequest = {
  /**
   * The date and time a rotation would begin. The first shift is calculated from this date and
   * time.
   */
  rotationStartTime?: Date;
  /** Used to filter the range of calculated shifts before sending the response back to the user. */
  startTime?: Date;
  /** The date and time a rotation shift would end. */
  endTime: Date;
  /** The contacts that would be assigned to a rotation. */
  members: string[];
  /**
   * The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority
   * (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul".
   */
  timeZoneId: string;
  recurrence: RecurrenceSettings;
  /** Information about changes that would be made in a rotation override. */
  overrides?: PreviewOverride[];
  /** A token to start the list. This token is used to get the next set of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this call. The call also returns a token that can be
   * specified in a subsequent call to get the next set of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPreviewRotationShiftsRequestSchema: Schema<ListPreviewRotationShiftsRequest> =
  s.object<ListPreviewRotationShiftsRequest>(
    {
      rotationStartTime: s.optional(s.dateTime()),
      startTime: s.optional(s.dateTime()),
      endTime: s.dateTime(),
      members: s.array(s.string()),
      timeZoneId: s.string(),
      recurrence: recurrenceSettingsSchema,
      overrides: s.optional(s.array(s.lazy(() => previewOverrideSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        rotationStartTime: "RotationStartTime",
        startTime: "StartTime",
        endTime: "EndTime",
        members: "Members",
        timeZoneId: "TimeZoneId",
        recurrence: "Recurrence",
        overrides: "Overrides",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
