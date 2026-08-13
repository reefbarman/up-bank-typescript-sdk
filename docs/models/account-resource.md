# AccountResource

Provides information about an Up bank account.


## Example Usage

```typescript
import { AccountResource } from "@reefbarman/up-bank-sdk/models";

let value: AccountResource = {
  type: "<value>",
  id: "<id>",
  attributes: {
    displayName: "Alexane.Thompson",
    accountType: "TRANSACTIONAL",
    ownershipType: "INDIVIDUAL",
    balance: {
      currencyCode: "SGD",
      value: "<value>",
      valueInBaseUnits: 611440,
    },
    createdAt: new Date("2024-02-07T23:54:15.088Z"),
  },
  relationships: {
    transactions: {},
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | *string*                                                                           | :heavy_check_mark:                                                                 | The type of this resource: `accounts`                                              |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | The unique identifier for this account.<br/>                                       |
| `attributes`                                                                       | [models.AccountResourceAttributes](../models/account-resource-attributes.md)       | :heavy_check_mark:                                                                 | N/A                                                                                |
| `relationships`                                                                    | [models.AccountResourceRelationships](../models/account-resource-relationships.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `links`                                                                            | [models.AccountResourceLinks](../models/account-resource-links.md)                 | :heavy_minus_sign:                                                                 | N/A                                                                                |