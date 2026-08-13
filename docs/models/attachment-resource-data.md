# AttachmentResourceData

## Example Usage

```typescript
import { AttachmentResourceData } from "@reefbarman/up-bank-sdk/models";

let value: AttachmentResourceData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | *string*                                                | :heavy_check_mark:                                      | The type of this resource: `transactions`               |
| `id`                                                    | *string*                                                | :heavy_check_mark:                                      | The unique identifier of the resource within its type.<br/> |