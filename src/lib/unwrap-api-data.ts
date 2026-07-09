/**
 * Unwraps backend `{ success, data }` envelopes (and nested `{ data }` shells)
 * so Zod schemas can validate the payload shape from Swagger.
 */
export function unwrapApiData(response: unknown): unknown {
  let current = response;

  for (let i = 0; i < 2; i += 1) {
    if (typeof current !== 'object' || current === null) {
      return current;
    }

    const record = current as Record<string, unknown>;
    if (!('data' in record)) {
      return current;
    }

    current = record.data;
  }

  return current;
}
