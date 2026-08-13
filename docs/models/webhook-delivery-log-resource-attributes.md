# WebhookDeliveryLogResourceAttributes

## Example Usage

```typescript
import { WebhookDeliveryLogResourceAttributes } from "@reefbarman/up-bank-sdk/models";

let value: WebhookDeliveryLogResourceAttributes = {
  request: {
    body: "<value>",
  },
  response: {
    statusCode: 191320,
    body: "<value>",
  },
  deliveryStatus: "UNDELIVERABLE",
  createdAt: new Date("2024-03-22T16:19:36.942Z"),
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `request`                                                                                     | [models.RequestT](../models/request-t.md)                                                     | :heavy_check_mark:                                                                            | Information about the request that was sent to the webhook URL.<br/>                          |
| `response`                                                                                    | [models.ResponseT](../models/response-t.md)                                                   | :heavy_check_mark:                                                                            | Information about the response that was received from the webhook URL.<br/>                   |
| `deliveryStatus`                                                                              | [models.DeliveryStatus](../models/delivery-status.md)                                         | :heavy_check_mark:                                                                            | The success or failure status of this delivery attempt.<br/>                                  |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | The date-time at which this log entry was created.<br/>                                       |