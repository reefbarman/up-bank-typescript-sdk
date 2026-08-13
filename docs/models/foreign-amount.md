# ForeignAmount

The foreign currency amount of this transaction. This field will be
`null` for domestic transactions. The amount was converted to the AUD
amount reflected in the `amount` of this transaction. Refer to the
`holdInfo` field for the original `foreignAmount` the transaction was
`HELD` at.


## Example Usage

```typescript
import { ForeignAmount } from "@reefbarman/up-bank-sdk/models";

let value: ForeignAmount = {
  currencyCode: "ANG",
  value: "<value>",
  valueInBaseUnits: 5213,
};
```

## Fields

| Field                                                                                                                                                                                                         | Type                                                                                                                                                                                                          | Required                                                                                                                                                                                                      | Description                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `currencyCode`                                                                                                                                                                                                | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The ISO 4217 currency code.<br/>                                                                                                                                                                              |
| `value`                                                                                                                                                                                                       | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money, formatted as a string in the relevant currency.<br/>For example, for an Australian dollar value of $10.56, this field will<br/>be `"10.56"`. The currency symbol is not included in the string.<br/> |
| `valueInBaseUnits`                                                                                                                                                                                            | *number*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money in the smallest denomination for the currency, as a<br/>64-bit integer.  For example, for an Australian dollar value of $10.56,<br/>this field will be `1056`.<br/>                       |