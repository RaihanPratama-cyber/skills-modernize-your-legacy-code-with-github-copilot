# Legacy COBOL Account Management System

## Overview
This COBOL application is a simple account management system. It lets a user view the current account balance, credit (deposit) money, debit (withdraw) money when sufficient funds are available, and exit. The initial balance is 1000.00. The system is split into three programs: `main.cob`, `operations.cob`, and `data.cob`.

## Files and Key Functions

### `src/cobol/main.cob` - MainProgram
Purpose: Entry point and user interface.
- Displays a menu in a loop until the user chooses to exit.
- Menu options: 1 View Balance, 2 Credit Account, 3 Debit Account, 4 Exit.
- Reads the user choice (`USER-CHOICE`) and dispatches with `EVALUATE`.
- For view balance, it calls `Operations` with `TOTAL`, then displays `FINAL-BALANCE`.
- For credit and debit, it prompts for an amount, then calls `Operations` with `CREDIT` or `DEBIT`.
- Handles invalid choices with an error message and repeats the menu.
- On exit, displays a goodbye message and stops the run.

### `src/cobol/operations.cob` - Operations
Purpose: Business logic for account operations.
- Receives `OPERATION-TYPE` (`TOTAL`, `CREDIT`, or `DEBIT`), `AMOUNT`, and returns `FINAL-BALANCE`.
- `TOTAL`: Reads the current balance through `DataProgram` (`READ`) and returns it.
- `CREDIT`: Reads the balance, adds `AMOUNT`, writes the updated balance through `DataProgram` (`WRITE`), and returns it.
- `DEBIT`: Reads the balance and only subtracts `AMOUNT` if the balance is greater than or equal to the amount; otherwise it reports insufficient funds. It then writes the balance back and returns it.

### `src/cobol/data.cob` - DataProgram
Purpose: Data storage / persistence layer.
- Owns the stored account balance (`STORAGE-BALANCE`), initialized to 1000.00.
- `READ`: Returns the stored balance to the caller.
- `WRITE`: Updates the stored balance with the supplied balance.
- This isolates storage from the menu and business logic.

## Business Requirements
- A user must be able to view the current account balance.
- A user must be able to credit/deposit an amount and see the balance increase.
- A user must be able to debit/withdraw an amount only when sufficient funds are available.
- A debit that exceeds the balance must be rejected with an insufficient funds message and must not overdraw the account.
- The starting balance is 1000.00.
- Invalid menu choices must be reported and the menu shown again.
- The user must be able to exit the program cleanly.
- Balance state must persist across operations within a run via the data program.

## Data Flow
`main.cob` collects user input and delegates to `operations.cob`. `operations.cob` applies the business rules and uses `data.cob` to read and write the stored balance. Results flow back to `main.cob` for display.

## Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant Main as main.cob (MainProgram)
    participant Ops as operations.cob (Operations)
    participant Data as data.cob (DataProgram)
    User->>Main: Start program
    loop Until user exits
        Main->>User: Display menu (View/Credit/Debit/Exit)
        User->>Main: Choose option and enter amount if needed
        alt View Balance
            Main->>Ops: Call TOTAL
            Ops->>Data: READ balance
            Data-->>Ops: Current balance
            Ops-->>Main: FINAL-BALANCE
            Main->>User: Display balance
        else Credit Account
            Main->>Ops: Call CREDIT with AMOUNT
            Ops->>Data: READ balance
            Data-->>Ops: Current balance
            Ops->>Ops: Add AMOUNT
            Ops->>Data: WRITE updated balance
            Ops-->>Main: FINAL-BALANCE
            Main->>User: Display updated balance
        else Debit Account
            Main->>Ops: Call DEBIT with AMOUNT
            Ops->>Data: READ balance
            Data-->>Ops: Current balance
            alt Sufficient funds
                Ops->>Ops: Subtract AMOUNT
            else Insufficient funds
                Ops->>User: Insufficient funds message
            end
            Ops->>Data: WRITE balance
            Ops-->>Main: FINAL-BALANCE
            Main->>User: Display updated balance
        else Exit
            Main->>User: Goodbye message
        end
    end
```
