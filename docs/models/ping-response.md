# PingResponse

Basic ping response to verify authentication.


## Example Usage

```typescript
import { PingResponse } from "@reefbarman/up-bank-sdk/models";

let value: PingResponse = {
  meta: {
    id: "<id>",
    statusEmoji: "<value>",
  },
};
```

## Fields

| Field                            | Type                             | Required                         | Description                      |
| -------------------------------- | -------------------------------- | -------------------------------- | -------------------------------- |
| `meta`                           | [models.Meta](../models/meta.md) | :heavy_check_mark:               | N/A                              |