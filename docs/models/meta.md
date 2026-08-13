# Meta

## Example Usage

```typescript
import { Meta } from "@reefbarman/up-bank-sdk/models";

let value: Meta = {
  id: "<id>",
  statusEmoji: "<value>",
};
```

## Fields

| Field                                                 | Type                                                  | Required                                              | Description                                           |
| ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| `id`                                                  | *string*                                              | :heavy_check_mark:                                    | The unique identifier of the authenticated customer.<br/> |
| `statusEmoji`                                         | *string*                                              | :heavy_check_mark:                                    | A cute emoji that represents the response status.<br/> |