# Test Plan - Legacy COBOL Account Management System

## Purpose and Scope
This test plan verifies that the modernized implementation preserves the business behavior of the legacy COBOL system documented in `docs/README.md`. It covers `main.cob` (menu/user interface), `operations.cob` (TOTAL, CREDIT, DEBIT business logic), and `data.cob` (balance storage, initial balance 1000.00).

## Test Environment and Preconditions
- Start from a fresh run so the stored balance is reset to the initial balance of 1000.00 unless a test case states otherwise.
- Each test case records the Test Case ID, Test Steps, expected result, and Expected Balance.
- Tests should be run against both the legacy COBOL behavior and the modernized code to confirm identical results.

## Test Cases

| Test Case ID | Feature | Test Steps | Expected Result | Expected Balance |
| --- | --- | --- | --- | --- |
| TC01 | View initial balance | Start program, choose 1 View Balance | Balance displayed is 1000.00 | 1000.00 |
| TC02 | Credit account | Choose 2 Credit Account, enter 250.00, then view balance | Balance increases and updated balance is displayed | 1250.00 |
| TC03 | Debit with sufficient funds | Choose 3 Debit Account, enter 200.00 from 1000.00, then view balance | Balance decreases and updated balance is displayed | 800.00 |
| TC04 | Debit exact balance | Debit 1000.00 from 1000.00 | Debit succeeds | 0.00 |
| TC05 | Debit insufficient funds | Debit 1500.00 from 1000.00 | Insufficient funds message is shown, debit is rejected, account is not overdrawn | 1000.00 |
| TC06 | Debit after credit | Credit 500.00, then debit 1200.00 | Debit succeeds | 300.00 |
| TC07 | Multiple operations persist | Credit 100.00, debit 50.00, credit 25.00, view balance | Balance persists across operations in one run | 1075.00 |
| TC08 | Invalid menu choice | Enter 9 or another invalid choice | Invalid choice error message is shown and the menu is displayed again | 1000.00 |
| TC09 | Exit program | Choose 4 Exit | Goodbye/exit message is shown and the program terminates cleanly | 1000.00 |
| TC10 | Decimal amounts | Credit 10.50, then debit 0.25 | Decimal/cents handling is correct | 1010.25 |
| TC11 | Zero amount edge case | Credit 0.00 and debit 0.00 | Balance remains unchanged | 1000.00 |
| TC12 | View balance does not change balance | View balance repeatedly | Balance remains the same each time | 1000.00 |

## Detailed Scenarios

### View Balance
Given the initial balance is 1000.00, when the user selects View Balance, then the system displays 1000.00 and returns to the menu.

### Credit / Deposit
Given a balance of 1000.00, when the user credits 250.00, then the new balance is 1250.00 and is stored for later operations.

### Debit / Withdrawal
Given a balance of 1000.00, when the user debits 200.00, then the new balance is 800.00.

### Insufficient Funds
Given a balance of 1000.00, when the user attempts to debit more than the balance, then the system reports insufficient funds and the balance is unchanged.

### Invalid Input and Exit
Invalid menu choices are rejected with a message and the menu repeats. Choosing Exit ends the program.

## Pass / Fail Criteria
- All test cases pass with the expected balance and message.
- No debit can make the balance negative.
- Credit, debit, and view operations behave the same as the legacy COBOL programs `main.cob`, `operations.cob`, and `data.cob`.
