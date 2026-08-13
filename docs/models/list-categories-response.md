# ListCategoriesResponse

Successful response to get all categories and their ancestry. The
returned list is not paginated.


## Example Usage

```typescript
import { ListCategoriesResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListCategoriesResponse = {
  data: [],
};
```

## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `data`                                                      | [models.CategoryResource](../models/category-resource.md)[] | :heavy_check_mark:                                          | The list of categories returned in this response.<br/>      |