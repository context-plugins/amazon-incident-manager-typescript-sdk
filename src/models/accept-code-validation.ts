import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional field that Incident Manager uses to ENFORCE AcceptCode validation when acknowledging
 * an page. Acknowledgement can occur by replying to a page, or when entering the AcceptCode in the
 * console. Enforcing AcceptCode validation causes Incident Manager to verify that the code entered
 * by the user matches the code sent by Incident Manager with the page. Incident Manager can also
 * IGNORE AcceptCode validation. Ignoring AcceptCode validation causes Incident Manager to accept
 * any value entered for the AcceptCode.
 */
export const AcceptCodeValidation = {
  Ignore: "IGNORE",
  Enforce: "ENFORCE",
} as const;
export type AcceptCodeValidation =
  | (typeof AcceptCodeValidation)[keyof typeof AcceptCodeValidation]
  | (string & {});

export const acceptCodeValidationSchema: EnumSchema<AcceptCodeValidation> =
  s.enumOf<AcceptCodeValidation>(AcceptCodeValidation);
