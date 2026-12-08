import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type indicates if the page was DELIVERED or READ. */
export const AcceptType = {
  Delivered: "DELIVERED",
  Read: "READ",
} as const;
export type AcceptType = (typeof AcceptType)[keyof typeof AcceptType] | (string & {});

export const acceptTypeSchema: EnumSchema<AcceptType> = s.enumOf<AcceptType>(AcceptType);
