<!-- Generated file — do not edit; regenerated with the SDK. -->

# CreateResponsePlan — operations

Accessor: `client.createResponsePlan` · Source: `src/resources/create-response-plan.ts` · 1 operation · Request and error types: namespace `CreateResponsePlan`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createResponsePlan

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createResponsePlan(request?: CreateResponsePlan.CreateResponsePlanRequestParams, options?: RequestOptions): ApiPromise<CreateResponsePlanOutput, CreateResponsePlan.CreateResponsePlanError>`
- **Wire**: `POST /createResponsePlan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateResponsePlanOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `CreateResponsePlan.CreateResponsePlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CreateResponsePlan.CreateResponsePlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateResponsePlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateResponsePlanRequest` | `createResponsePlanRequestSchema` | `src/models/create-response-plan-request.ts` |
| `CreateResponsePlanOutput` | `createResponsePlanOutputSchema` | `src/models/create-response-plan-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

