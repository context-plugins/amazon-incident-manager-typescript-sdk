import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRotationResult = {
  /** The Amazon Resource Name (ARN) of the created rotation. */
  rotationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRotationResultSchema: Schema<CreateRotationResult> = s.object<CreateRotationResult>(
  {
    rotationArn: s.string(),
    _keysMap: {
      rotationArn: "RotationArn",
    },
  },
  { additionalProperties: s.json() },
);
