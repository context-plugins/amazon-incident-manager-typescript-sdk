import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsmContactsServiceQuotaExceededExceptionError = {
  message: string;
  /** Identifier of the resource affected */
  resourceId?: string;
  /** Type of the resource affected */
  resourceType?: string;
  /** Service Quotas requirement to identify originating service */
  quotaCode: string;
  /** Service Quotas requirement to identify originating quota */
  serviceCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmContactsServiceQuotaExceededExceptionErrorSchema: Schema<SsmContactsServiceQuotaExceededExceptionError> =
  s.object<SsmContactsServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      quotaCode: s.string(),
      serviceCode: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        quotaCode: "QuotaCode",
        serviceCode: "ServiceCode",
      },
    },
    { additionalProperties: s.json() },
  );
