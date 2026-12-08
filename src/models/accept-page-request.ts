import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acceptCodeValidationSchema, type AcceptCodeValidation } from "./accept-code-validation.js";
import { acceptTypeSchema, type AcceptType } from "./accept-type.js";

export type AcceptPageRequest = {
  /** The Amazon Resource Name (ARN) of the engagement to a contact channel. */
  pageId: string;
  /** The ARN of the contact channel. */
  contactChannelId?: string;
  /** The type indicates if the page was DELIVERED or READ. */
  acceptType: AcceptType;
  /** Information provided by the user when the user acknowledges the page. */
  note?: string;
  /** A 6-digit code used to acknowledge the page. */
  acceptCode: string;
  /**
   * An optional field that Incident Manager uses to ENFORCE AcceptCode validation when
   * acknowledging an page. Acknowledgement can occur by replying to a page, or when entering the
   * AcceptCode in the console. Enforcing AcceptCode validation causes Incident Manager to verify
   * that the code entered by the user matches the code sent by Incident Manager with the page.
   * Incident Manager can also IGNORE AcceptCode validation. Ignoring AcceptCode validation causes
   * Incident Manager to accept any value entered for the AcceptCode.
   */
  acceptCodeValidation?: AcceptCodeValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptPageRequestSchema: Schema<AcceptPageRequest> = s.object<AcceptPageRequest>(
  {
    pageId: s.string(),
    contactChannelId: s.optional(s.string()),
    acceptType: acceptTypeSchema,
    note: s.optional(s.string()),
    acceptCode: s.string(),
    acceptCodeValidation: s.optional(s.lazy(() => acceptCodeValidationSchema)),
    _keysMap: {
      pageId: "PageId",
      contactChannelId: "ContactChannelId",
      acceptType: "AcceptType",
      note: "Note",
      acceptCode: "AcceptCode",
      acceptCodeValidation: "AcceptCodeValidation",
    },
  },
  { additionalProperties: s.json() },
);
