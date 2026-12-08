<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListReplicationSets — operations

Accessor: `client.listReplicationSets` · Source: `src/resources/list-replication-sets.ts` · 1 operation · Request and error types: namespace `ListReplicationSets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listReplicationSets

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listReplicationSets(request?: ListReplicationSets.ListReplicationSetsRequestParams, options?: RequestOptions): ApiPromise<ListReplicationSetsOutput, ListReplicationSets.ListReplicationSetsError>`
- **Wire**: `POST /listReplicationSets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListReplicationSetsOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ListReplicationSets.ListReplicationSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListReplicationSets.ListReplicationSetsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListReplicationSetsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListReplicationSetsRequest` | `listReplicationSetsRequestSchema` | `src/models/list-replication-sets-request.ts` |
| `ListReplicationSetsOutput` | `listReplicationSetsOutputSchema` | `src/models/list-replication-sets-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

