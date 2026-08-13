# PerformingCustomer

The customer who initated the transaction.  For 2Up accounts this could be the customer who's card was used.


## Example Usage

```typescript
import { PerformingCustomer } from "@reefbarman/up-bank-sdk/models";

let value: PerformingCustomer = {
  displayName: "Eleanore17",
};
```

## Fields

| Field                                         | Type                                          | Required                                      | Description                                   |
| --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `displayName`                                 | *string*                                      | :heavy_check_mark:                            | The Upname or preferred name of the customer<br/> |