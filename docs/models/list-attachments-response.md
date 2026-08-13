# ListAttachmentsResponse

Successful response to get all attachments. This returns a paginated list of
attachments, which can be scrolled by following the `prev` and `next` links if
present.


## Example Usage

```typescript
import { ListAttachmentsResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListAttachmentsResponse = {
  data: [],
  links: {
    prev: "<value>",
    next: "<value>",
  },
};
```

## Fields

| Field                                                                               | Type                                                                                | Required                                                                            | Description                                                                         |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `data`                                                                              | [models.AttachmentResource](../models/attachment-resource.md)[]                     | :heavy_check_mark:                                                                  | The list of attachments returned in this response.<br/>                             |
| `links`                                                                             | [models.ListAttachmentsResponseLinks](../models/list-attachments-response-links.md) | :heavy_check_mark:                                                                  | N/A                                                                                 |