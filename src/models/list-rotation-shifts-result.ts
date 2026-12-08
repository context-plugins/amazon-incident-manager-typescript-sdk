import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rotationShiftSchema, type RotationShift } from "./rotation-shift.js";

export type ListRotationShiftsResult = {
  /** Information about shifts that meet the filter criteria. */
  rotationShifts?: RotationShift[];
  /**
   * The token for the next set of items to return. Use this token to get the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRotationShiftsResultSchema: Schema<ListRotationShiftsResult> =
  s.object<ListRotationShiftsResult>(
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
