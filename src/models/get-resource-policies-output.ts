import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourcePolicySchema, type ResourcePolicy } from "./resource-policy.js";

export type GetResourcePoliciesOutput = {
  /** Details about the resource policy attached to the response plan. */
  resourcePolicies: ResourcePolicy[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePoliciesOutputSchema: Schema<GetResourcePoliciesOutput> =
  s.object<GetResourcePoliciesOutput>(
    {
      resourcePolicies: s.array(s.lazy(() => resourcePolicySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
