// Modernized from the legacy COBOL account management system.
// main.cob -> menu / user interface
// operations.cob -> TOTAL, CREDIT and DEBIT business logic
// data.cob -> balance storage, initial balance 1000.00
const readline = require('node:readline');

let balance = 1000.00;

function resetBalance(initialBalance = 1000.00) {
  balance = Number(initialBalance);
  return balance;
}

function getBalance() {
  return balance;
}

function total() {
  return getBalance();
}

function viewBalance() {
  return getBalance();
}

function credit(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid amount');
  }
  balance = Math.round((balance + value) * 100) / 100;
  return balance;
}

function debit(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid amount');
  }
  if (balance >= value) {
    balance = Math.round((balance - value) * 100) / 100;
  } else {
    console.log('Insufficient funds for this debit.');
  }
  return balance;
}

function formatBalance(value = balance) {
  return Number(value).toFixed(2);
}

function displayMenu() {
  console.log('--------------------------------');
  console.log('Account Management System');
  console.log('1. View Balance');
  console.log('2. Credit Account');
  console.log('3. Debit Account');
  console.log('4. Exit');
  console.log('--------------------------------');
}

function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const askMenu = () => {
    displayMenu();
    rl.question('Enter your choice (1-4): ', (choice) => {
      switch (String(choice).trim()) {
        case '1':
          console.log(`Current Balance: ${formatBalance(total())}`);
          askMenu();
          break;
        case '2':
          rl.question('Enter amount to credit: ', (amount) => {
            credit(Number(amount));
            console.log(`Amount credited. New Balance: ${formatBalance()}`);
            askMenu();
          });
          break;
        case '3':
          rl.question('Enter amount to debit: ', (amount) => {
            debit(Number(amount));
            console.log(`New Balance: ${formatBalance()}`);
            askMenu();
          });
          break;
        case '4':
          console.log('Exiting the program. Goodbye!');
          rl.close();
          break;
        default:
          console.log('Invalid choice. Please select a valid option.');
          askMenu();
          break;
      }
    });
  };
  askMenu();
}

if (require.main === module) {
  main();
}

module.exports = {
  getBalance,
  viewBalance,
  total,
  credit,
  debit,
  resetBalance,
  formatBalance,
  displayMenu,
  main,
};
