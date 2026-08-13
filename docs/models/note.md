# Note

A customer provided note about the transaction.  Can only be provided by Up High subscribers.


## Example Usage

```typescript
import { Note } from "@reefbarman/up-bank-sdk/models";

let value: Note = {
  text: "<value>",
};
```

## Fields

| Field                               | Type                                | Required                            | Description                         |
| ----------------------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| `text`                              | *string*                            | :heavy_check_mark:                  | A text note about the transaction.<br/> |