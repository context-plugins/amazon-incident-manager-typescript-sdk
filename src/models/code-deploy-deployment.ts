import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeDeployDeployment = {
  /** The timestamp for when the CodeDeploy deployment began. */
  startTime: string;
  /**
   * The timestamp for when the CodeDeploy deployment ended. Not reported for deployments that are
   * still in progress.
   */
  endTime?: string;
  /**
   * The Amazon Resource Name (ARN) of the CodeDeploy deployment group associated with the
   * deployment.
   */
  deploymentGroupArn: string;
  /** The ID of the CodeDeploy deployment. */
  deploymentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeDeployDeploymentSchema: Schema<CodeDeployDeployment> = s.object<CodeDeployDeployment>(
  {
    startTime: s.string(),
    endTime: s.optional(s.string()),
    deploymentGroupArn: s.string(),
    deploymentId: s.string(),
  },
  { additionalProperties: s.json() },
);
