# GetCategoryResponse

Successful response to get a single category and its ancestry.


## Example Usage

```typescript
import { GetCategoryResponse } from "@reefbarman/up-bank-sdk/models";

let value: GetCategoryResponse = {
  data: {
    type: "<value>",
    id: "<id>",
    attributes: {
      name: "<value>",
    },
    relationships: {
      parent: {
        data: {
          type: "<value>",
          id: "<id>",
        },
      },
      children: {
        data: [
          {
            type: "<value>",
            id: "<id>",
          },
        ],
      },
    },
  },
};
```

## Fields

| Field                                                     | Type                                                      | Required                                                  | Description                                               |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| `data`                                                    | [models.CategoryResource](../models/category-resource.md) | :heavy_check_mark:                                        | The category returned in this response.<br/>              |