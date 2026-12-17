'use strict';

// fetchBytes wraps request and response-stream errors. Classify only known
// transport causes, never the generic "fetch failed" text or a TLS error.
const transientCodes = new Set([
  'ECONNRESET', 'ECONNREFUSED', 'ENETUNREACH', 'EHOSTUNREACH', 'EAI_AGAIN', 'ETIMEDOUT',
  'UND_ERR_SOCKET', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT',
]);

function transientTransportCode(error) {
  if (error?.code !== 'acquisition_unavailable' || error.status !== undefined) return null;
  const code = error.cause?.cause?.code ?? error.cause?.code;
  return transientCodes.has(code) ? code : null;
}

module.exports = { transientTransportCode };
