import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetIncidentFindingsError = {
  /**
   * The ID of a specified finding for which an error was returned for a BatchGetIncidentFindings
   * operation.
   */
  findingId: string;
  /**
   * The code associated with an error that was returned for a BatchGetIncidentFindings operation.
   */
  code: string;
  /** The description for an error that was returned for a BatchGetIncidentFindings operation. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetIncidentFindingsErrorSchema: Schema<BatchGetIncidentFindingsError> =
  s.object<BatchGetIncidentFindingsError>(
    {
      findingId: s.string(),
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
