# WebhookDeliveryLogResourceData

## Example Usage

```typescript
import { WebhookDeliveryLogResourceData } from "@reefbarman/up-bank-sdk/models";

let value: WebhookDeliveryLogResourceData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `type`                                                  | *string*                                                | :heavy_check_mark:                                      | The type of this resource: `webhook-events`             |
| `id`                                                    | *string*                                                | :heavy_check_mark:                                      | The unique identifier of the resource within its type.<br/> |