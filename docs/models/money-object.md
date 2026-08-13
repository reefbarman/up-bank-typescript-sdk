# MoneyObject

Provides information about a value of money.


## Example Usage

```typescript
import { MoneyObject } from "@reefbarman/up-bank-sdk/models";

let value: MoneyObject = {
  currencyCode: "ARS",
  value: "<value>",
  valueInBaseUnits: 384178,
};
```

## Fields

| Field                                                                                                                                                                                                         | Type                                                                                                                                                                                                          | Required                                                                                                                                                                                                      | Description                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `currencyCode`                                                                                                                                                                                                | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The ISO 4217 currency code.<br/>                                                                                                                                                                              |
| `value`                                                                                                                                                                                                       | *string*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money, formatted as a string in the relevant currency.<br/>For example, for an Australian dollar value of $10.56, this field will<br/>be `"10.56"`. The currency symbol is not included in the string.<br/> |
| `valueInBaseUnits`                                                                                                                                                                                            | *number*                                                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | The amount of money in the smallest denomination for the currency, as a<br/>64-bit integer.  For example, for an Australian dollar value of $10.56,<br/>this field will be `1056`.<br/>                       |