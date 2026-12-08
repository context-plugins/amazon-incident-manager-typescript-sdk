<!-- Generated file — do not edit; regenerated with the SDK. -->

# Getreplicationset — operations

Accessor: `client.getreplicationset` · Source: `src/resources/getreplicationset.ts` · 1 operation · Request and error types: namespace `Getreplicationset`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getReplicationSet

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getReplicationSet(request: Getreplicationset.GetReplicationSetRequest, options?: RequestOptions): ApiPromise<GetReplicationSetOutput, Getreplicationset.GetReplicationSetError>`
- **Wire**: `GET /getReplicationSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetReplicationSetOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Getreplicationset.GetReplicationSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Getreplicationset.GetReplicationSetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arn` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetReplicationSetOutput` | `getReplicationSetOutputSchema` | `src/models/get-replication-set-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

