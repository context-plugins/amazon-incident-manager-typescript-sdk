<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getresourcepolicies — operations

Accessor: `client.getresourcepolicies` · Source: `src/resources/getresourcepolicies.ts` · 1 operation · Request and error types: namespace `Getresourcepolicies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getResourcePolicies

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicies(request: Getresourcepolicies.GetResourcePoliciesRequestParams, options?: RequestOptions): ApiPromise<GetResourcePoliciesOutput, Getresourcepolicies.GetResourcePoliciesError>`
- **Wire**: `POST /getResourcePolicies`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetResourcePoliciesOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Getresourcepolicies.GetResourcePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getresourcepolicies.GetResourcePoliciesRequestParams` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `query` | `string` | yes |
| `body` | `body` | `GetResourcePoliciesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourcePoliciesRequest` | `getResourcePoliciesRequestSchema` | `src/models/get-resource-policies-request.ts` |
| `GetResourcePoliciesOutput` | `getResourcePoliciesOutputSchema` | `src/models/get-resource-policies-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

