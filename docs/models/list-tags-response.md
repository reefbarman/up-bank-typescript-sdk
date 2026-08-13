# ListTagsResponse

Successful response to get all tags. This returns a paginated list of
tags, which can be scrolled by following the `prev` and `next` links if
present.


## Example Usage

```typescript
import { ListTagsResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListTagsResponse = {
  data: [],
  links: {
    prev: "<value>",
    next: "<value>",
  },
};
```

## Fields

| Field                                                                 | Type                                                                  | Required                                                              | Description                                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `data`                                                                | [models.TagResource](../models/tag-resource.md)[]                     | :heavy_check_mark:                                                    | The list of tags returned in this response.<br/>                      |
| `links`                                                               | [models.ListTagsResponseLinks](../models/list-tags-response-links.md) | :heavy_check_mark:                                                    | N/A                                                                   |