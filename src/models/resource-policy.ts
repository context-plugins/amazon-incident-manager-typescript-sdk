import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourcePolicy = {
  /** The JSON blob that describes the policy. */
  policyDocument: string;
  /** The ID of the resource policy. */
  policyId: string;
  /** The Amazon Web Services Region that policy allows resources to be used in. */
  ramResourceShareRegion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePolicySchema: Schema<ResourcePolicy> = s.object<ResourcePolicy>(
  {
    policyDocument: s.string(),
    policyId: s.string(),
    ramResourceShareRegion: s.string(),
  },
  { additionalProperties: s.json() },
);
