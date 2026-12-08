import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependentEntitySchema, type DependentEntity } from "./dependent-entity.js";

export type SsmContactsConflictExceptionError = {
  message: string;
  /** Identifier of the resource in use */
  resourceId: string;
  /** Type of the resource in use */
  resourceType: string;
  /**
   * List of dependent entities containing information on relation type and resourceArns linked to
   * the resource in use
   */
  dependentEntities?: DependentEntity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ssmContactsConflictExceptionErrorSchema: Schema<SsmContactsConflictExceptionError> =
  s.object<SsmContactsConflictExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      dependentEntities: s.optional(s.array(s.lazy(() => dependentEntitySchema))),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        dependentEntities: "DependentEntities",
      },
    },
    { additionalProperties: s.json() },
  );
