import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { planSchema, type Plan } from "./plan.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeCreateContactRequestSchema,
  type TypeCreateContactRequest,
} from "./type-create-contact-request.js";

export type CreateContactRequest = {
  /**
   * The short name to quickly identify a contact or escalation plan. The contact alias must be
   * unique and identifiable.
   */
  alias: string;
  /** The full name of the contact or escalation plan. */
  displayName?: string;
  /**
   * The type of contact to create. PERSONAL: A single, individual contact. ESCALATION: An
   * escalation plan. ONCALL_SCHEDULE: An on-call schedule.
   */
  type: TypeCreateContactRequest;
  plan: Plan;
  /**
   * Adds a tag to the target. You can only tag resources created in the first Region of your
   * replication set.
   */
  tags?: Tag[];
  /** A token ensuring that the operation is called only once with the specified details. */
  idempotencyToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactRequestSchema: Schema<CreateContactRequest> = s.object<CreateContactRequest>(
  {
    alias: s.string(),
    displayName: s.optional(s.string()),
    type: typeCreateContactRequestSchema,
    plan: planSchema,
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    idempotencyToken: s.optional(s.string()),
    _keysMap: {
      alias: "Alias",
      displayName: "DisplayName",
      type: "Type",
      plan: "Plan",
      tags: "Tags",
      idempotencyToken: "IdempotencyToken",
    },
  },
  { additionalProperties: s.json() },
);
