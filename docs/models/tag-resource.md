# TagResource

Provides information about a tag.


## Example Usage

```typescript
import { TagResource } from "@reefbarman/up-bank-sdk/models";

let value: TagResource = {
  type: "<value>",
  id: "<id>",
  relationships: {
    transactions: {},
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `type`                                                                     | *string*                                                                   | :heavy_check_mark:                                                         | The type of this resource: `tags`                                          |
| `id`                                                                       | *string*                                                                   | :heavy_check_mark:                                                         | The label of the tag, which also acts as the tag’s unique identifier.<br/> |
| `relationships`                                                            | [models.TagResourceRelationships](../models/tag-resource-relationships.md) | :heavy_check_mark:                                                         | N/A                                                                        |