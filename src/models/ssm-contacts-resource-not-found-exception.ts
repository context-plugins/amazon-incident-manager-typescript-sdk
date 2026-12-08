import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SsmContactsResourceNotFoundException = {
  message: string;
  /** Hypothetical resource identifier that was not found */
  resourceId: string;
  /** Hypothetical resource type that was not found */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmContactsResourceNotFoundExceptionSchema: Schema<SsmContactsResourceNotFoundException> =
  s.object<SsmContactsResourceNotFoundException>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
