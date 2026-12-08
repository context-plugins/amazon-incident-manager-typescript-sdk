import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rotationOverrideSchema, type RotationOverride } from "./rotation-override.js";

export type ListRotationOverridesResult = {
  /** A list of rotation overrides in the specified time range. */
  rotationOverrides?: RotationOverride[];
  /**
   * The token for the next set of items to return. Use this token to get the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRotationOverridesResultSchema: Schema<ListRotationOverridesResult> =
  s.object<ListRotationOverridesResult>(
    {
      rotationOverrides: s.optional(s.array(s.lazy(() => rotationOverrideSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        rotationOverrides: "RotationOverrides",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
