import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addRegionActionSchema, type AddRegionAction } from "./add-region-action.js";
import { deleteRegionActionSchema, type DeleteRegionAction } from "./delete-region-action.js";

/** Exactly one member is set. */
export type UpdateReplicationSetAction = {
  addRegionAction?: AddRegionAction;
  deleteRegionAction?: DeleteRegionAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReplicationSetActionSchema: Schema<UpdateReplicationSetAction> =
  s.object<UpdateReplicationSetAction>(
    {
      addRegionAction: s.optional(s.lazy(() => addRegionActionSchema)),
      deleteRegionAction: s.optional(s.lazy(() => deleteRegionActionSchema)),
    },
    { additionalProperties: s.json() },
  );
