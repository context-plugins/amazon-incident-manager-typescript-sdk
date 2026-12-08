import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rotationShiftSchema, type RotationShift } from "./rotation-shift.js";

export type ListPreviewRotationShiftsResult = {
  /** Details about a rotation shift, including times, types, and contacts. */
  rotationShifts?: RotationShift[];
  /**
   * The token for the next set of items to return. This token is used to get the next set of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPreviewRotationShiftsResultSchema: Schema<ListPreviewRotationShiftsResult> =
  s.object<ListPreviewRotationShiftsResult>(
    {
      rotationShifts: s.optional(s.array(s.lazy(() => rotationShiftSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        rotationShifts: "RotationShifts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
