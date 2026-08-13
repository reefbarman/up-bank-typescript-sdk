# CategoryResourceRelationships

## Example Usage

```typescript
import { CategoryResourceRelationships } from "@reefbarman/up-bank-sdk/models";

let value: CategoryResourceRelationships = {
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
};
```

## Fields

| Field                                    | Type                                     | Required                                 | Description                              |
| ---------------------------------------- | ---------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| `parent`                                 | [models.Parent](../models/parent.md)     | :heavy_check_mark:                       | N/A                                      |
| `children`                               | [models.Children](../models/children.md) | :heavy_check_mark:                       | N/A                                      |