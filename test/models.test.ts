import { describe, expect, it } from "vitest";

import { transactionResourceFromJSON } from "../src/models/transaction-resource.js";

function transactionFixture(overrides: Record<string, unknown> = {}) {
  return {
    type: "transactions",
    id: "transaction-1",
    attributes: {
      status: "SETTLED",
      rawText: "COFFEE SHOP 123",
      description: "Coffee Shop",
      message: null,
      isCategorizable: true,
      holdInfo: null,
      roundUp: null,
      cashback: null,
      amount: {
        currencyCode: "AUD",
        value: "-5.50",
        valueInBaseUnits: -550,
      },
      foreignAmount: null,
      cardPurchaseMethod: null,
      settledAt: "2026-08-12T23:10:00+10:00",
      createdAt: "2026-08-12T22:55:00+10:00",
      transactionType: "Purchase",
      note: null,
      performingCustomer: null,
      deepLinkURL: "up://transaction/transaction-1",
      ...overrides,
    },
    relationships: {
      account: {
        data: { type: "accounts", id: "account-1" },
        links: { related: "https://api.up.com.au/api/v1/accounts/account-1" },
      },
      transferAccount: { data: null },
      category: { data: null },
      parentCategory: { data: null },
      tags: { data: [] },
      attachment: { data: null },
    },
    links: {
      self: "https://api.up.com.au/api/v1/transactions/transaction-1",
    },
  };
}

describe("generated transaction models", () => {
  it("parses nullable relationships, integer base units, and deep links", () => {
    const result = transactionResourceFromJSON(
      JSON.stringify(transactionFixture()),
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.attributes.amount.valueInBaseUnits).toBe(-550);
    expect(result.value.attributes.deepLinkURL).toBe(
      "up://transaction/transaction-1",
    );
    expect(result.value.relationships.transferAccount.data).toBeNull();
    expect(result.value.attributes.settledAt).toBeInstanceOf(Date);
  });

  it("accepts unknown response enum values for forward compatibility", () => {
    const result = transactionResourceFromJSON(
      JSON.stringify(transactionFixture({ status: "REVERSED" })),
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.attributes.status).toBe("REVERSED");
  });

  it("keeps deepLinkURL optional for older responses", () => {
    const fixture = transactionFixture({ deepLinkURL: undefined });

    const result = transactionResourceFromJSON(JSON.stringify(fixture));

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.attributes.deepLinkURL).toBeUndefined();
  });
});
