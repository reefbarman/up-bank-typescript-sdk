# CategoryResource

Provides information about a category and its ancestry.


## Example Usage

```typescript
import { CategoryResource } from "@reefbarman/up-bank-sdk/models";

let value: CategoryResource = {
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
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `type`                                                                                 | *string*                                                                               | :heavy_check_mark:                                                                     | The type of this resource: `categories`                                                |
| `id`                                                                                   | *string*                                                                               | :heavy_check_mark:                                                                     | The unique identifier for this category. This is a human-readable but<br/>URL-safe value.<br/> |
| `attributes`                                                                           | [models.CategoryResourceAttributes](../models/category-resource-attributes.md)         | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `relationships`                                                                        | [models.CategoryResourceRelationships](../models/category-resource-relationships.md)   | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `links`                                                                                | [models.CategoryResourceLinks](../models/category-resource-links.md)                   | :heavy_minus_sign:                                                                     | N/A                                                                                    |