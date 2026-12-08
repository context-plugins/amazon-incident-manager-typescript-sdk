<!-- Generated file — do not edit; regenerated with the SDK. -->

# UpdateDeletionProtection — operations

Accessor: `client.updateDeletionProtection` · Source: `src/resources/update-deletion-protection.ts` · 1 operation · Request and error types: namespace `UpdateDeletionProtection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### updateDeletionProtection

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDeletionProtection(request?: UpdateDeletionProtection.UpdateDeletionProtectionRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, UpdateDeletionProtection.UpdateDeletionProtectionError>`
- **Wire**: `POST /updateDeletionProtection`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `UpdateDeletionProtection.UpdateDeletionProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UpdateDeletionProtection.UpdateDeletionProtectionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateDeletionProtectionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateDeletionProtectionRequest` | `updateDeletionProtectionRequestSchema` | `src/models/update-deletion-protection-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

