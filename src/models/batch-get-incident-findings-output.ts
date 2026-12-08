import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetIncidentFindingsErrorSchema,
  type BatchGetIncidentFindingsError,
} from "./batch-get-incident-findings-error.js";
import { findingSchema, type Finding } from "./finding.js";

export type BatchGetIncidentFindingsOutput = {
  /** Information about the requested findings. */
  findings: Finding[];
  /** A list of errors encountered during the operation. */
  errors: BatchGetIncidentFindingsError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetIncidentFindingsOutputSchema: Schema<BatchGetIncidentFindingsOutput> =
  s.object<BatchGetIncidentFindingsOutput>(
    {
      findings: s.array(s.lazy(() => findingSchema)),
      errors: s.array(s.lazy(() => batchGetIncidentFindingsErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
