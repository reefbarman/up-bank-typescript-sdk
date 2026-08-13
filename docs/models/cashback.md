# Cashback

If all or part of this transaction was instantly reimbursed in the
form of cashback, details of the reimbursement.


## Example Usage

```typescript
import { Cashback } from "@reefbarman/up-bank-sdk/models";

let value: Cashback = {
  description: "smooth till space",
  amount: {
    currencyCode: "ISK",
    value: "<value>",
    valueInBaseUnits: 866847,
  },
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `description`                                                        | *string*                                                             | :heavy_check_mark:                                                   | A brief description of why this cashback was paid.<br/>              |
| `amount`                                                             | [models.MoneyObject](../models/money-object.md)                      | :heavy_check_mark:                                                   | The total amount of cashback paid, represented as a positive value.<br/> |