import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRotationRequest = {
  /** The Amazon Resource Name (ARN) of the on-call rotation to retrieve information about. */
  rotationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRotationRequestSchema: Schema<GetRotationRequest> = s.object<GetRotationRequest>(
  {
    rotationId: s.string(),
    _keysMap: {
      rotationId: "RotationId",
    },
  },
  { additionalProperties: s.json() },
);
