import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetIncidentFindingsRequest = {
  /** The Amazon Resource Name (ARN) of the incident for which you want to view finding details. */
  incidentRecordArn: string;
  /** A list of IDs of findings for which you want to view details. */
  findingIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetIncidentFindingsRequestSchema: Schema<BatchGetIncidentFindingsRequest> =
  s.object<BatchGetIncidentFindingsRequest>(
    {
      incidentRecordArn: s.string(),
      findingIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
