import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRotationOverrideRequest = {
  /** The Amazon Resource Name (ARN) of the rotation that was overridden. */
  rotationId: string;
  /** The Amazon Resource Name (ARN) of the on-call rotation override to delete. */
  rotationOverrideId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRotationOverrideRequestSchema: Schema<DeleteRotationOverrideRequest> =
  s.object<DeleteRotationOverrideRequest>(
    {
      rotationId: s.string(),
      rotationOverrideId: s.string(),
      _keysMap: {
        rotationId: "RotationId",
        rotationOverrideId: "RotationOverrideId",
      },
    },
    { additionalProperties: s.json() },
  );
