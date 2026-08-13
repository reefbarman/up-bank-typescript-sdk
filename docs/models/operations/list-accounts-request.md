# ListAccountsRequest

## Example Usage

```typescript
import { ListAccountsRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListAccountsRequest = {
  pageSize: 30,
  filterAccountType: "SAVER",
  filterOwnershipType: "INDIVIDUAL",
};
```

## Fields

| Field                                                                                                                   | Type                                                                                                                    | Required                                                                                                                | Description                                                                                                             | Example                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `pageSize`                                                                                                              | *number*                                                                                                                | :heavy_minus_sign:                                                                                                      | The number of records to return in each page.<br/>                                                                      | 30                                                                                                                      |
| `filterAccountType`                                                                                                     | [models.AccountTypeEnum](../../models/account-type-enum.md)                                                             | :heavy_minus_sign:                                                                                                      | The type of account for which to return records. This<br/>can be used to filter Savers from spending accounts.<br/>     | SAVER                                                                                                                   |
| `filterOwnershipType`                                                                                                   | [models.OwnershipTypeEnum](../../models/ownership-type-enum.md)                                                         | :heavy_minus_sign:                                                                                                      | The account ownership structure for which to return<br/>records. This can be used to filter 2Up accounts from Up<br/>accounts.<br/> | INDIVIDUAL                                                                                                              |