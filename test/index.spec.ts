import { env, createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { describe, it, expect } from "vitest";
import worker from "../src/index";

const IncomingRequest = Request<unknown, IncomingRequestCfProperties>;

describe("worker", () => {
	it("静的ファイルに一致しないパスは 404", async () => {
		const ctx = createExecutionContext();
		const response = await worker.fetch(new IncomingRequest("http://example.com/nope"), env, ctx);
		await waitOnExecutionContext(ctx);
		expect(response.status).toBe(404);
	});
});
