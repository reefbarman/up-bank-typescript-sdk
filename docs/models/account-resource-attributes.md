# AccountResourceAttributes

## Example Usage

```typescript
import { AccountResourceAttributes } from "@reefbarman/up-bank-sdk/models";

let value: AccountResourceAttributes = {
  displayName: "Barrett.Schinner-Kertzmann",
  accountType: "HOME_LOAN",
  ownershipType: "JOINT",
  balance: {
    currencyCode: "SGD",
    value: "<value>",
    valueInBaseUnits: 611440,
  },
  createdAt: new Date("2024-08-19T00:12:00.064Z"),
};
```

## Fields

| Field                                                                                              | Type                                                                                               | Required                                                                                           | Description                                                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `displayName`                                                                                      | *string*                                                                                           | :heavy_check_mark:                                                                                 | The name associated with the account in the Up application.<br/>                                   |
| `accountType`                                                                                      | [models.AccountType](../models/account-type.md)                                                    | :heavy_check_mark:                                                                                 | The bank account type of this account.<br/>                                                        |
| `ownershipType`                                                                                    | [models.OwnershipType](../models/ownership-type.md)                                                | :heavy_check_mark:                                                                                 | The ownership structure for this account.<br/>                                                     |
| `balance`                                                                                          | [models.MoneyObject](../models/money-object.md)                                                    | :heavy_check_mark:                                                                                 | The available balance of the account, taking into account any amounts<br/>that are currently on hold.<br/> |
| `createdAt`                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)      | :heavy_check_mark:                                                                                 | The date-time at which this account was first opened.<br/>                                         |