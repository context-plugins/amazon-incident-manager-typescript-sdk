import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContactChannels = {
  SsmContactsListContactChannels: "SSMContacts.ListContactChannels",
} as const;
export type XAmzTargetListContactChannels =
  | (typeof XAmzTargetListContactChannels)[keyof typeof XAmzTargetListContactChannels]
  | (string & {});

export const xAmzTargetListContactChannelsSchema: EnumSchema<XAmzTargetListContactChannels> =
  s.enumOf<XAmzTargetListContactChannels>(XAmzTargetListContactChannels);
