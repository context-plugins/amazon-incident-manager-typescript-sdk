import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudFormationStackUpdate = {
  /** The timestamp for when the CloudFormation stack creation or update began. */
  startTime: string;
  /**
   * The timestamp for when the CloudFormation stack creation or update ended. Not reported for
   * deployments that are still in progress.
   */
  endTime?: string;
  /** The Amazon Resource Name (ARN) of the CloudFormation stack involved in the update. */
  stackArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudFormationStackUpdateSchema: Schema<CloudFormationStackUpdate> =
  s.object<CloudFormationStackUpdate>(
    {
      startTime: s.string(),
      endTime: s.optional(s.string()),
      stackArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
