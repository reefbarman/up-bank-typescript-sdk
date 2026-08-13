# RoundUp

Details of how this transaction was rounded-up. If no Round Up was
applied this field will be `null`.


## Example Usage

```typescript
import { RoundUp } from "@reefbarman/up-bank-sdk/models";

let value: RoundUp = {
  amount: {
    currencyCode: "ISK",
    value: "<value>",
    valueInBaseUnits: 866847,
  },
  boostPortion: {
    currencyCode: "GNF",
    value: "<value>",
    valueInBaseUnits: 591435,
  },
};
```

## Fields

| Field                                                                                                                                                               | Type                                                                                                                                                                | Required                                                                                                                                                            | Description                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `amount`                                                                                                                                                            | [models.MoneyObject](../models/money-object.md)                                                                                                                     | :heavy_check_mark:                                                                                                                                                  | The total amount of this Round Up, including any boosts, represented as<br/>a negative value.<br/>                                                                  |
| `boostPortion`                                                                                                                                                      | [models.BoostPortion](../models/boost-portion.md)                                                                                                                   | :heavy_check_mark:                                                                                                                                                  | The portion of the Round Up `amount` owing to boosted Round Ups,<br/>represented as a negative value. If no boost was added to the Round Up<br/>this field will be `null`.<br/> |