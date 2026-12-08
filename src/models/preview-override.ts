import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreviewOverride = {
  /** Information about contacts to add to an on-call rotation override. */
  newMembers?: string[];
  /** Information about the time a rotation override would begin. */
  startTime?: Date;
  /** Information about the time a rotation override would end. */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewOverrideSchema: Schema<PreviewOverride> = s.object<PreviewOverride>(
  {
    newMembers: s.optional(s.array(s.string())),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      newMembers: "NewMembers",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
