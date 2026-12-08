import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingDetailsSchema, type FindingDetails } from "./finding-details.js";

export type Finding = {
  /** The ID assigned to the finding. */
  id: string;
  /** The timestamp for when a finding was created. */
  creationTime: string;
  /** The timestamp for when the finding was most recently updated with additional information. */
  lastModifiedTime: string;
  /** Exactly one member is set. */
  details?: FindingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSchema: Schema<Finding> = s.object<Finding>(
  {
    id: s.string(),
    creationTime: s.string(),
    lastModifiedTime: s.string(),
    details: s.optional(s.lazy(() => findingDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
