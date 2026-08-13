# CategoryData

## Example Usage

```typescript
import { CategoryData } from "@reefbarman/up-bank-sdk/models";

let value: CategoryData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | *string*                                                | :heavy_check_mark:                                      | The type of this resource: `categories`                 |
| `id`                                                    | *string*                                                | :heavy_check_mark:                                      | The unique identifier of the resource within its type.<br/> |