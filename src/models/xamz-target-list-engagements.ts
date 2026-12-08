import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEngagements = {
  SsmContactsListEngagements: "SSMContacts.ListEngagements",
} as const;
export type XAmzTargetListEngagements =
  | (typeof XAmzTargetListEngagements)[keyof typeof XAmzTargetListEngagements]
  | (string & {});

export const xAmzTargetListEngagementsSchema: EnumSchema<XAmzTargetListEngagements> =
  s.enumOf<XAmzTargetListEngagements>(XAmzTargetListEngagements);
