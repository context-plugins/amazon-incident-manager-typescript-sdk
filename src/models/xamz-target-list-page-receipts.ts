import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPageReceipts = {
  SsmContactsListPageReceipts: "SSMContacts.ListPageReceipts",
} as const;
export type XAmzTargetListPageReceipts =
  | (typeof XAmzTargetListPageReceipts)[keyof typeof XAmzTargetListPageReceipts]
  | (string & {});

export const xAmzTargetListPageReceiptsSchema: EnumSchema<XAmzTargetListPageReceipts> =
  s.enumOf<XAmzTargetListPageReceipts>(XAmzTargetListPageReceipts);
