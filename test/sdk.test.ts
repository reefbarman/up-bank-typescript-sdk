import { describe, expect, it } from "vitest";

import { HTTPClient, UpBank } from "../src/index.js";
import { ErrorResponse } from "../src/models/errors/error-response.js";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("UpBank SDK transport", () => {
  it("sends the personal access token as a bearer token", async () => {
    let capturedRequest: Request | undefined;
    const httpClient = new HTTPClient({
      fetcher: async (request) => {
        capturedRequest = request as Request;
        return jsonResponse({ meta: { id: "customer-1", statusEmoji: "⚡" } });
      },
    });
    const sdk = new UpBank({ bearerAuth: "test-token", httpClient });

    const result = await sdk.utility.ping();

    expect(result.meta.id).toBe("customer-1");
    expect(capturedRequest?.headers.get("authorization")).toBe(
      "Bearer test-token",
    );
    expect(capturedRequest?.url).toBe("https://api.up.com.au/api/v1/util/ping");
  });

  it("follows Up's opaque next URL verbatim", async () => {
    const nextURL =
      "https://api.up.com.au/api/v1/transactions?page%5Bafter%5D=opaque%3D%3D&page%5Bsize%5D=2";
    const requestedURLs: string[] = [];
    const httpClient = new HTTPClient({
      fetcher: async (request) => {
        const url = (request as Request).url;
        requestedURLs.push(url);
        return jsonResponse({
          data: [],
          links: {
            prev: null,
            next: requestedURLs.length === 1 ? nextURL : null,
          },
        });
      },
    });
    const sdk = new UpBank({ bearerAuth: "test-token", httpClient });

    const iterator = await sdk.transactions.list({ pageSize: 2 });
    const pages = [];
    for await (const page of iterator) {
      pages.push(page);
    }

    expect(pages).toHaveLength(2);
    expect(requestedURLs).toEqual([
      "https://api.up.com.au/api/v1/transactions?page%5Bsize%5D=2",
      nextURL,
    ]);
  });

  it("throws Up's structured error response", async () => {
    const httpClient = new HTTPClient({
      fetcher: async () =>
        jsonResponse(
          {
            errors: [
              {
                status: "401",
                title: "Not Authorized",
                detail: "The supplied token is invalid.",
              },
            ],
          },
          401,
        ),
    });
    const sdk = new UpBank({ bearerAuth: "invalid-token", httpClient });

    await expect(sdk.utility.ping()).rejects.toMatchObject({
      name: "ErrorResponse",
      errors: [
        {
          status: "401",
          title: "Not Authorized",
          detail: "The supplied token is invalid.",
        },
      ],
    } satisfies Partial<ErrorResponse>);
  });

  it("retries configured transient statuses", async () => {
    let attempts = 0;
    const httpClient = new HTTPClient({
      fetcher: async () => {
        attempts += 1;
        if (attempts === 1) {
          return jsonResponse({ errors: [] }, 429);
        }
        return jsonResponse({ meta: { id: "customer-1", statusEmoji: "⚡" } });
      },
    });
    const sdk = new UpBank({ bearerAuth: "test-token", httpClient });

    const result = await sdk.utility.ping({
      retries: {
        strategy: "backoff",
        backoff: {
          initialInterval: 1,
          maxInterval: 1,
          exponent: 1,
          maxElapsedTime: 100,
        },
      },
    });

    expect(result.meta.id).toBe("customer-1");
    expect(attempts).toBe(2);
  });

  it("handles successful 204 mutation responses without a body", async () => {
    let capturedRequest: Request | undefined;
    const httpClient = new HTTPClient({
      fetcher: async (request) => {
        capturedRequest = request as Request;
        return new Response(null, { status: 204 });
      },
    });
    const sdk = new UpBank({ bearerAuth: "test-token", httpClient });

    await expect(
      sdk.transactions.removeTags({
        transactionId: "transaction-1",
        body: {
          data: [{ type: "tags", id: "Holiday" }],
        },
      }),
    ).resolves.toBeUndefined();
    expect(capturedRequest?.method).toBe("DELETE");
    await expect(capturedRequest?.json()).resolves.toEqual({
      data: [{ type: "tags", id: "Holiday" }],
    });
  });
});
