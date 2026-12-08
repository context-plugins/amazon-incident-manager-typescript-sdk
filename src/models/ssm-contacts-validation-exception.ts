import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type SsmContactsValidationException = {
  message: string;
  /** Reason the request failed validation */
  reason?: Reason;
  /** The fields that caused the error */
  fields?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmContactsValidationExceptionSchema: Schema<SsmContactsValidationException> =
  s.object<SsmContactsValidationException>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonSchema)),
      fields: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
      _keysMap: {
        message: "Message",
        reason: "Reason",
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
