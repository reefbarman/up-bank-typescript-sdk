# WebhookEventResourceAttributes

## Example Usage

```typescript
import { WebhookEventResourceAttributes } from "@reefbarman/up-bank-sdk/models";

let value: WebhookEventResourceAttributes = {
  eventType: "TRANSACTION_CREATED",
  createdAt: new Date("2025-05-13T03:15:15.758Z"),
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `eventType`                                                                                          | [models.EventType](../models/event-type.md)                                                          | :heavy_check_mark:                                                                                   | The type of this event. This can be used to determine what action to<br/>take in response to the event.<br/> |
| `createdAt`                                                                                          | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)        | :heavy_check_mark:                                                                                   | The date-time at which this event was generated.<br/>                                                |