# Status

The current processing status of this transaction, according to
whether or not this transaction has settled or is still held.


## Example Usage

```typescript
import { Status } from "@reefbarman/up-bank-sdk/models";

let value: Status = "SETTLED";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"HELD" | "SETTLED" | Unrecognized<string>
```