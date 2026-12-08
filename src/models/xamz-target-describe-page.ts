import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePage = {
  SsmContactsDescribePage: "SSMContacts.DescribePage",
} as const;
export type XAmzTargetDescribePage =
  | (typeof XAmzTargetDescribePage)[keyof typeof XAmzTargetDescribePage]
  | (string & {});

export const xAmzTargetDescribePageSchema: EnumSchema<XAmzTargetDescribePage> =
  s.enumOf<XAmzTargetDescribePage>(XAmzTargetDescribePage);
