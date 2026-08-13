# HoldInfoForeignAmount

The foreign currency amount of this transaction while in the `HELD`
status. This field will be `null` for domestic transactions. The amount
was converted to the AUD amount reflected in the `amount` field.


## Example Usage

```typescript
import { HoldInfoForeignAmount } from "@reefbarman/up-bank-sdk/models";

let value: HoldInfoForeignAmount = {
  currencyCode: "BZD",
  value: "<value>",
  valueInBaseUnits: 551891,
};
```

## Fields

| Field                                                                                                                                                                                                         | Type                                                                                                                                                                                                          | Required                                                                                                                                                                                                      | Description                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `currencyCode`                                                                                                                                                                                                | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The ISO 4217 currency code.<br/>                                                                                                                                                                              |
| `value`                                                                                                                                                                                                       | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money, formatted as a string in the relevant currency.<br/>For example, for an Australian dollar value of $10.56, this field will<br/>be `"10.56"`. The currency symbol is not included in the string.<br/> |
| `valueInBaseUnits`                                                                                                                                                                                            | *number*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money in the smallest denomination for the currency, as a<br/>64-bit integer.  For example, for an Australian dollar value of $10.56,<br/>this field will be `1056`.<br/>                       |