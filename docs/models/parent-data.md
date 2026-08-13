# ParentData

## Example Usage

```typescript
import { ParentData } from "@reefbarman/up-bank-sdk/models";

let value: ParentData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | *string*                                                | :heavy_check_mark:                                      | The type of this resource: `categories`                 |
| `id`                                                    | *string*                                                | :heavy_check_mark:                                      | The unique identifier of the resource within its type.<br/> |