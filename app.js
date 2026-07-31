




// ///////////////////////////

class BankAccount {
  constructor() {
    this.balance = 0;
  }

    deposit(amount) {   
        if (amount > 0) {
            this.balance += amount;
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
        }
    }

    getBalance() {
        return this.balance;
    }
}

const account = new BankAccount();
account.deposit(500);
console.log(account.getBalance());
account.withdraw(250);
console.log(account.getBalance());
account.withdraw(100);
console.log(account.getBalance());
account.deposit(-50);
console.log(account.getBalance());