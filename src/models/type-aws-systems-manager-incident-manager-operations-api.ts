import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of contact for a resolution step. */
export const TypeAwsSystemsManagerIncidentManagerOperationsApi = {
  Personal: "PERSONAL",
  Escalation: "ESCALATION",
  OncallSchedule: "ONCALL_SCHEDULE",
} as const;
export type TypeAwsSystemsManagerIncidentManagerOperationsApi =
  | (typeof TypeAwsSystemsManagerIncidentManagerOperationsApi)[keyof typeof TypeAwsSystemsManagerIncidentManagerOperationsApi]
  | (string & {});

export const typeAwsSystemsManagerIncidentManagerOperationsApiSchema: EnumSchema<TypeAwsSystemsManagerIncidentManagerOperationsApi> =
  s.enumOf<TypeAwsSystemsManagerIncidentManagerOperationsApi>(
    TypeAwsSystemsManagerIncidentManagerOperationsApi,
  );
