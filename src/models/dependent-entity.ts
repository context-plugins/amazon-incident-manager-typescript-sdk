import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DependentEntity = {
  /**
   * The type of relationship between one resource and the other resource that it is related to or
   * depends on.
   */
  relationType: string;
  /** The Amazon Resource Names (ARNs) of the dependent resources. */
  dependentResourceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dependentEntitySchema: Schema<DependentEntity> = s.object<DependentEntity>(
  {
    relationType: s.string(),
    dependentResourceIds: s.array(s.string()),
    _keysMap: {
      relationType: "RelationType",
      dependentResourceIds: "DependentResourceIds",
    },
  },
  { additionalProperties: s.json() },
);
