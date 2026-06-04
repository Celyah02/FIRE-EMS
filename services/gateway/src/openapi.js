/**
 * Unified OpenAPI spec for the API Gateway.
 *
 * Each microservice ships its own OpenAPI document (served at its own /docs).
 * This module merges them all into a single spec so the gateway can expose one
 * Swagger UI at http://localhost:8080/docs that documents every endpoint.
 *
 * How the merge works:
 * - Every service's `paths` are relative to the service root (e.g. /extinguishers).
 *   Through the gateway those live under /api/* and the /api prefix is stripped
 *   before forwarding. So we set a single server of http://localhost:8080/api and
 *   keep the service paths as-is — "Try it out" then calls the gateway correctly.
 * - All `components.schemas` are merged into one bag. Shared names (e.g.
 *   ErrorEnvelope) are structurally identical across services, so last-wins is safe.
 */
const services = [
  require('../../user-service/src/openapi'),
  require('../../extinguisher-service/src/openapi'),
  require('../../inspection-service/src/openapi'),
  require('../../reporting-service/src/openapi'),
  require('../../notification-service/src/openapi'),
];

const paths = {};
const schemas = {};

for (const spec of services) {
  Object.assign(paths, spec.paths || {});
  Object.assign(schemas, (spec.components && spec.components.schemas) || {});
}

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'FEMS — Fire Extinguisher Management System (Unified API)',
    version: '1.0.0',
    description:
      'Single Swagger view of every FEMS microservice, served through the API gateway.\n\n' +
      '**Auth:** call `POST /auth/login` to get a token, then click **Authorize** and paste it to call protected routes.',
  },
  servers: [
    { url: 'http://localhost:8080/api', description: 'Via API gateway' },
  ],
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas,
  },
  security: [{ bearerAuth: [] }],
  paths,
};
