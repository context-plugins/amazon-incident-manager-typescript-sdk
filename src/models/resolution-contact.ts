import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsSystemsManagerIncidentManagerOperationsApiSchema,
  type TypeAwsSystemsManagerIncidentManagerOperationsApi,
} from "./type-aws-systems-manager-incident-manager-operations-api.js";

export type ResolutionContact = {
  /** The Amazon Resource Name (ARN) of a contact in the engagement resolution process. */
  contactArn: string;
  /** The type of contact for a resolution step. */
  type: TypeAwsSystemsManagerIncidentManagerOperationsApi;
  /** The stage in the escalation plan that resolves to this contact. */
  stageIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolutionContactSchema: Schema<ResolutionContact> = s.object<ResolutionContact>(
  {
    contactArn: s.string(),
    type: typeAwsSystemsManagerIncidentManagerOperationsApiSchema,
    stageIndex: s.optional(s.int()),
    _keysMap: {
      contactArn: "ContactArn",
      type: "Type",
      stageIndex: "StageIndex",
    },
  },
  { additionalProperties: s.json() },
);
