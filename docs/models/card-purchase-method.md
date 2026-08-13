# CardPurchaseMethod

Information about the card used for this transaction, if applicable.


## Example Usage

```typescript
import { CardPurchaseMethod } from "@reefbarman/up-bank-sdk/models";

let value: CardPurchaseMethod = {
  method: "CARD_ON_FILE",
  cardNumberSuffix: "<value>",
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `method`                                                                | [models.Method](../models/method.md)                                    | :heavy_check_mark:                                                      | The type of card purchase.<br/>                                         |
| `cardNumberSuffix`                                                      | *string*                                                                | :heavy_check_mark:                                                      | The last four digits of the card used for the purchase, if applicable.<br/> |