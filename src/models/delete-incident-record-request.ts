import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIncidentRecordRequest = {
  /** The Amazon Resource Name (ARN) of the incident record you are deleting. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIncidentRecordRequestSchema: Schema<DeleteIncidentRecordRequest> =
  s.object<DeleteIncidentRecordRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
