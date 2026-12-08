import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRotationRequest = {
  /** The Amazon Resource Name (ARN) of the on-call rotation to delete. */
  rotationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRotationRequestSchema: Schema<DeleteRotationRequest> = s.object<DeleteRotationRequest>(
  {
    rotationId: s.string(),
    _keysMap: {
      rotationId: "RotationId",
    },
  },
  { additionalProperties: s.json() },
);
