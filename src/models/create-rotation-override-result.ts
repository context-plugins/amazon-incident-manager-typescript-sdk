import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRotationOverrideResult = {
  /** The Amazon Resource Name (ARN) of the created rotation override. */
  rotationOverrideId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRotationOverrideResultSchema: Schema<CreateRotationOverrideResult> =
  s.object<CreateRotationOverrideResult>(
    {
      rotationOverrideId: s.string(),
      _keysMap: {
        rotationOverrideId: "RotationOverrideId",
      },
    },
    { additionalProperties: s.json() },
  );
