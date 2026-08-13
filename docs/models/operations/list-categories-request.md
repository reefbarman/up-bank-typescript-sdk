# ListCategoriesRequest

## Example Usage

```typescript
import { ListCategoriesRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListCategoriesRequest = {
  filterParent: "good-life",
};
```

## Fields

| Field                                                                                                                                                    | Type                                                                                                                                                     | Required                                                                                                                                                 | Description                                                                                                                                              | Example                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `filterParent`                                                                                                                                           | *string*                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                       | The unique identifier of a parent category for which to<br/>return only its children. Providing an invalid category<br/>identifier results in a `404` response.<br/> | good-life                                                                                                                                                |