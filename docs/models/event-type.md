# EventType

The type of this event. This can be used to determine what action to
take in response to the event.


## Example Usage

```typescript
import { EventType } from "@reefbarman/up-bank-sdk/models";

let value: EventType = "TRANSACTION_SETTLED";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"TRANSACTION_CREATED" | "TRANSACTION_SETTLED" | "TRANSACTION_DELETED" | "PING" | Unrecognized<string>
```