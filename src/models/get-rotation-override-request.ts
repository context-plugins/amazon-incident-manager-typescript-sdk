import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRotationOverrideRequest = {
  /** The Amazon Resource Name (ARN) of the overridden rotation to retrieve information about. */
  rotationId: string;
  /**
   * The Amazon Resource Name (ARN) of the on-call rotation override to retrieve information about.
   */
  rotationOverrideId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRotationOverrideRequestSchema: Schema<GetRotationOverrideRequest> =
  s.object<GetRotationOverrideRequest>(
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
