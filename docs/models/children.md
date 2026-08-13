# Children

## Example Usage

```typescript
import { Children } from "@reefbarman/up-bank-sdk/models";

let value: Children = {
  data: [
    {
      type: "<value>",
      id: "<id>",
    },
  ],
};
```

## Fields

| Field                                               | Type                                                | Required                                            | Description                                         |
| --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| `data`                                              | [models.ChildrenData](../models/children-data.md)[] | :heavy_check_mark:                                  | N/A                                                 |
| `links`                                             | [models.ChildrenLinks](../models/children-links.md) | :heavy_minus_sign:                                  | N/A                                                 |