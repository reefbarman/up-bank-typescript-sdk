# AttachmentData

## Example Usage

```typescript
import { AttachmentData } from "@reefbarman/up-bank-sdk/models";

let value: AttachmentData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | *string*                                                | :heavy_check_mark:                                      | The type of this resource: `attachments`                |
| `id`                                                    | *string*                                                | :heavy_check_mark:                                      | The unique identifier of the resource within its type.<br/> |