import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudFormationStackUpdateSchema,
  type CloudFormationStackUpdate,
} from "./cloud-formation-stack-update.js";
import { codeDeployDeploymentSchema, type CodeDeployDeployment } from "./code-deploy-deployment.js";

/** Exactly one member is set. */
export type FindingDetails = {
  codeDeployDeployment?: CodeDeployDeployment;
  cloudFormationStackUpdate?: CloudFormationStackUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingDetailsSchema: Schema<FindingDetails> = s.object<FindingDetails>(
  {
    codeDeployDeployment: s.optional(s.lazy(() => codeDeployDeploymentSchema)),
    cloudFormationStackUpdate: s.optional(s.lazy(() => cloudFormationStackUpdateSchema)),
  },
  { additionalProperties: s.json() },
);
