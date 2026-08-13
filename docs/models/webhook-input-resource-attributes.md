# WebhookInputResourceAttributes

## Example Usage

```typescript
import { WebhookInputResourceAttributes } from "@reefbarman/up-bank-sdk/models";

let value: WebhookInputResourceAttributes = {
  url: "https://buzzing-someplace.com",
};
```

## Fields

| Field                                                                                                                                   | Type                                                                                                                                    | Required                                                                                                                                | Description                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `url`                                                                                                                                   | *string*                                                                                                                                | :heavy_check_mark:                                                                                                                      | The URL that this webhook should post events to. This must be a valid<br/>HTTP or HTTPS URL that does not exceed 300 characters in length.<br/> |
| `description`                                                                                                                           | *string*                                                                                                                                | :heavy_minus_sign:                                                                                                                      | An optional description for this webhook, up to 64 characters in<br/>length.<br/>                                                       |