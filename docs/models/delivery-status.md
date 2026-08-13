# DeliveryStatus

The success or failure status of this delivery attempt.


## Example Usage

```typescript
import { DeliveryStatus } from "@reefbarman/up-bank-sdk/models";

let value: DeliveryStatus = "DELIVERED";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"DELIVERED" | "UNDELIVERABLE" | "BAD_RESPONSE_CODE" | Unrecognized<string>
```