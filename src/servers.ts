import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ssm-contacts.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ssm-incidents.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi: resolveBaseUrl(
      defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi: (subPath) => ({
      baseUrl: base.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApiServer(
  options: ClientOptions,
): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi.baseUrl.decode(
      options.serverOptions?.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi.region.decode(
        options.serverOptions?.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi?.region,
      ),
    },
  };
}
