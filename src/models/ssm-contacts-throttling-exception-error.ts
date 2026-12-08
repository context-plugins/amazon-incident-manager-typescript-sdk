import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsmContactsThrottlingExceptionError = {
  message: string;
  /** Service Quotas requirement to identify originating service */
  quotaCode?: string;
  /** Service Quotas requirement to identify originating quota */
  serviceCode?: string;
  /** Advice to clients on when the call can be safely retried */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmContactsThrottlingExceptionErrorSchema: Schema<SsmContactsThrottlingExceptionError> =
  s.object<SsmContactsThrottlingExceptionError>(
    {
      message: s.string(),
      quotaCode: s.optional(s.string()),
      serviceCode: s.optional(s.string()),
      retryAfterSeconds: s.optional(s.int()),
      _keysMap: {
        message: "Message",
        quotaCode: "QuotaCode",
        serviceCode: "ServiceCode",
        retryAfterSeconds: "RetryAfterSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
