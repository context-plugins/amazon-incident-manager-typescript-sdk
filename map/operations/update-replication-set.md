<!-- Generated file — do not edit; regenerated with the SDK. -->

# UpdateReplicationSet — operations

Accessor: `client.updateReplicationSet` · Source: `src/resources/update-replication-set.ts` · 1 operation · Request and error types: namespace `UpdateReplicationSet`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateReplicationSet

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateReplicationSet(request?: UpdateReplicationSet.UpdateReplicationSetRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, UpdateReplicationSet.UpdateReplicationSetError>`
- **Wire**: `POST /updateReplicationSet`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `UpdateReplicationSet.UpdateReplicationSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UpdateReplicationSet.UpdateReplicationSetRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateReplicationSetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateReplicationSetRequest` | `updateReplicationSetRequestSchema` | `src/models/update-replication-set-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

