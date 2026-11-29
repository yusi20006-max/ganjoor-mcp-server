import assert from "node:assert/strict";
import { readResponseTextBounded, GanjoorApiError } from "../src/client.js";

const normal = new Response(new TextEncoder().encode("small body"));
assert.equal(await readResponseTextBounded(normal, "/test"), "small body");

const encoder = new TextEncoder();
const largeResponse = new Response(new ReadableStream<Uint8Array>({
  start(controller) {
    controller.enqueue(encoder.encode("x".repeat(5 * 1024 * 1024 + 1)));
    controller.close();
  },
}));
await assert.rejects(
  readResponseTextBounded(largeResponse, "/oversized"),
  (error: unknown) => error instanceof GanjoorApiError && error.status === 502 && /response exceeded/.test(error.message),
);
console.log("Upstream response-size tests passed.");
