import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rotationSchema, type Rotation } from "./rotation.js";

export type ListRotationsResult = {
  /**
   * The token for the next set of items to return. Use this token to get the next set of results.
   */
  nextToken?: string;
  /** Information about rotations that meet the filter criteria. */
  rotations: Rotation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRotationsResultSchema: Schema<ListRotationsResult> = s.object<ListRotationsResult>(
  {
    nextToken: s.optional(s.string()),
    rotations: s.array(s.lazy(() => rotationSchema)),
    _keysMap: {
      nextToken: "NextToken",
      rotations: "Rotations",
    },
  },
  { additionalProperties: s.json() },
);
