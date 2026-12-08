import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededException = {
  message: string;
  /** The identifier for the requested resource */
  resourceIdentifier?: string;
  /** The resource type */
  resourceType?: string;
  /** Originating service code */
  serviceCode: string;
  /** Originating quota code */
  quotaCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionSchema: Schema<ServiceQuotaExceededException> =
  s.object<ServiceQuotaExceededException>(
    {
      message: s.string(),
      resourceIdentifier: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      serviceCode: s.string(),
      quotaCode: s.string(),
    },
    { additionalProperties: s.json() },
  );
