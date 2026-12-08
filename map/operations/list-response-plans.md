<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListResponsePlans — operations

Accessor: `client.listResponsePlans` · Source: `src/resources/list-response-plans.ts` · 1 operation · Request and error types: namespace `ListResponsePlans`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listResponsePlans

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listResponsePlans(request?: ListResponsePlans.ListResponsePlansRequestParams, options?: RequestOptions): ApiPromise<ListResponsePlansOutput, ListResponsePlans.ListResponsePlansError>`
- **Wire**: `POST /listResponsePlans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListResponsePlansOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ListResponsePlans.ListResponsePlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListResponsePlans.ListResponsePlansRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListResponsePlansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResponsePlansRequest` | `listResponsePlansRequestSchema` | `src/models/list-response-plans-request.ts` |
| `ListResponsePlansOutput` | `listResponsePlansOutputSchema` | `src/models/list-response-plans-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

