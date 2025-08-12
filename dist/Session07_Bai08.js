"use strict";
(() => {
    let Status;
    (function (Status) {
        Status["Active"] = "active";
        Status["Frozen"] = "frozen";
    })(Status || (Status = {}));
    class Account {
        constructor(accountNumber, balance) {
            this.accountNumber = accountNumber;
            this.balance = balance;
            this.history = [];
            this.status = Status.Active;
        }
        deposit(input) {
            if (input <= 0) {
                console.log(`So tien nap vao phai lon hon 0`);
                return;
            }
            this.balance += input;
            this.history.push(`Da nap ${input} | So du hien tai: ${this.balance}`);
        }
        withdraw(input) {
            if (input <= 0) {
                console.log(`So tien rut phai lon hon 0`);
                return;
            }
            if (this.balance < input) {
                console.log(`So du khong du de thuc hien giao dich nay`);
                return;
            }
            this.balance -= input;
            this.history.push(`Da rut ${input} | So du hien tai: ${this.balance}`);
        }
        showHistory() {
            console.log(`Lich su giao dich: `);
            this.history.forEach(h => {
                console.log(h);
            });
        }
    }
    class SavingAccount extends Account {
        constructor(accountNumber, balance, interestRate) {
            super(accountNumber, balance);
            this.interestRate = interestRate;
        }
        withdraw(input) {
            if (input <= 0) {
                console.log(`So tien rut phai lon hon 0`);
                return;
            }
            if (this.balance < input) {
                console.log(`So du khong du de thuc hien giao dich nay`);
                return;
            }
            this.balance -= input;
            if (this.balance < 0) {
                this.balance = 0;
            }
            this.history.push(`Da rut ${input} | So du hien tai: ${this.balance}`);
        }
    }
    class CheckingAccount extends Account {
        constructor(accountNumber, initialBalance, overdraftLimit) {
            super(accountNumber, initialBalance);
            this.overdraftLimit = overdraftLimit;
        }
        withdraw(input) {
            if (input <= 0) {
                console.log("So tien rut phai lon hon 0");
                return;
            }
            if (input > this.balance + this.overdraftLimit) {
                console.log("Vuot qua han muc cho phep");
                return;
            }
            this.balance -= input;
            this.history.push(`Da rut: ${input} | So du: ${this.balance}`);
        }
    }
    const savingAcc = new SavingAccount("123456789", 1000, 0.05);
    savingAcc.deposit(500);
    savingAcc.withdraw(300);
    savingAcc.withdraw(1500);
    savingAcc.showHistory();
    const checkingAcc = new CheckingAccount("987654321", 1000, 500);
    checkingAcc.deposit(200);
    checkingAcc.withdraw(1100);
    checkingAcc.withdraw(700);
    checkingAcc.withdraw(500);
    checkingAcc.showHistory();
})();
