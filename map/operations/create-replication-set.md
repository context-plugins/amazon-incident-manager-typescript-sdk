<!-- Generated file — do not edit; regenerated with the SDK. -->

# CreateReplicationSet — operations

Accessor: `client.createReplicationSet` · Source: `src/resources/create-replication-set.ts` · 1 operation · Request and error types: namespace `CreateReplicationSet`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationSet

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createReplicationSet(request?: CreateReplicationSet.CreateReplicationSetRequestParams, options?: RequestOptions): ApiPromise<CreateReplicationSetOutput, CreateReplicationSet.CreateReplicationSetError>`
- **Wire**: `POST /createReplicationSet`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateReplicationSetOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `CreateReplicationSet.CreateReplicationSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CreateReplicationSet.CreateReplicationSetRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateReplicationSetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateReplicationSetRequest` | `createReplicationSetRequestSchema` | `src/models/create-replication-set-request.ts` |
| `CreateReplicationSetOutput` | `createReplicationSetOutputSchema` | `src/models/create-replication-set-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

