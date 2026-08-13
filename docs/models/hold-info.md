# HoldInfo

If this transaction is currently in the `HELD` status, or was ever in
the `HELD` status, the `amount` and `foreignAmount` of the
transaction while `HELD`.


## Example Usage

```typescript
import { HoldInfo } from "@reefbarman/up-bank-sdk/models";

let value: HoldInfo = {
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
};
```

## Fields

| Field                                                                                                                                                                                                         | Type                                                                                                                                                                                                          | Required                                                                                                                                                                                                      | Description                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `amount`                                                                                                                                                                                                      | [models.MoneyObject](../models/money-object.md)                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                            | The amount of this transaction while in the `HELD` status, in<br/>Australian dollars.<br/>                                                                                                                    |
| `foreignAmount`                                                                                                                                                                                               | [models.HoldInfoForeignAmount](../models/hold-info-foreign-amount.md)                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                            | The foreign currency amount of this transaction while in the `HELD`<br/>status. This field will be `null` for domestic transactions. The amount<br/>was converted to the AUD amount reflected in the `amount` field.<br/> |