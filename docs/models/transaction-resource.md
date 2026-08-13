# TransactionResource

## Example Usage

```typescript
import { TransactionResource } from "@reefbarman/up-bank-sdk/models";

let value: TransactionResource = {
  type: "<value>",
  id: "<id>",
  attributes: {
    status: "HELD",
    rawText: "<value>",
    description:
      "furthermore sadly accentuate mesh since instead sympathetically bowler",
    message: "<value>",
    isCategorizable: false,
    holdInfo: {
      amount: {
        currencyCode: "ISK",
        value: "<value>",
        valueInBaseUnits: 866847,
      },
      foreignAmount: {
        currencyCode: "TND",
        value: "<value>",
        valueInBaseUnits: 809245,
      },
    },
    roundUp: {
      amount: {
        currencyCode: "ISK",
        value: "<value>",
        valueInBaseUnits: 866847,
      },
      boostPortion: null,
    },
    cashback: {
      description: "especially boastfully drat",
      amount: {
        currencyCode: "ISK",
        value: "<value>",
        valueInBaseUnits: 866847,
      },
    },
    amount: {
      currencyCode: "ISK",
      value: "<value>",
      valueInBaseUnits: 866847,
    },
    foreignAmount: {
      currencyCode: "TTD",
      value: "<value>",
      valueInBaseUnits: 474405,
    },
    cardPurchaseMethod: {
      method: "ECOMMERCE",
      cardNumberSuffix: "<value>",
    },
    settledAt: new Date("2025-07-16T14:17:19.806Z"),
    createdAt: new Date("2024-04-13T15:21:26.351Z"),
    transactionType: "<value>",
    note: {
      text: "<value>",
    },
    performingCustomer: {
      displayName: "Hermina_Keeling41",
    },
  },
  relationships: {
    account: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
    transferAccount: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
    category: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
    parentCategory: {
      data: null,
    },
    tags: {
      data: [],
    },
    attachment: {
      data: null,
    },
  },
};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `type`                                                                                     | *string*                                                                                   | :heavy_check_mark:                                                                         | The type of this resource: `transactions`                                                  |
| `id`                                                                                       | *string*                                                                                   | :heavy_check_mark:                                                                         | The unique identifier for this transaction.<br/>                                           |
| `attributes`                                                                               | [models.TransactionResourceAttributes](../models/transaction-resource-attributes.md)       | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `relationships`                                                                            | [models.TransactionResourceRelationships](../models/transaction-resource-relationships.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |
| `links`                                                                                    | [models.TransactionResourceLinks](../models/transaction-resource-links.md)                 | :heavy_minus_sign:                                                                         | N/A                                                                                        |