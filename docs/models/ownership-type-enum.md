# OwnershipTypeEnum

Specifies the structure under which a bank account is owned. Currently
returned values are `INDIVIDUAL` and `JOINT`.


## Example Usage

```typescript
import { OwnershipTypeEnum } from "@reefbarman/up-bank-sdk/models";

let value: OwnershipTypeEnum = "INDIVIDUAL";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"INDIVIDUAL" | "JOINT" | Unrecognized<string>
```