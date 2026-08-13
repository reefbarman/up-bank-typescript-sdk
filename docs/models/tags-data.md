# TagsData

## Example Usage

```typescript
import { TagsData } from "@reefbarman/up-bank-sdk/models";

let value: TagsData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `type`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | The type of this resource: `tags`                                      |
| `id`                                                                   | *string*                                                               | :heavy_check_mark:                                                     | The label of the tag, which also acts as the tag’s unique identifier.<br/> |