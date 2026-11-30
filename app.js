class BankAccount{
  constructor(balance = 0,){
    this.balance = balance;
    this.transactions = [];
  }

  deposit(amount){
    if(amount > 0){
      // Push the new object to the transaction array with a type of deposit and the amount deposited
      // Update the balance 
      // Return 'Successfully deposited ${amount}. New balance: ${balnce}.
      this.transactions.push({type: "deposit", amount: amount})
      this.balance = this.balance + amount;
      return `Successfully deposited ${amount}. New balance: ${this.balance}.`;
    }else{
     return `Deposit amount must be greater than zero`;
    }
  }

  withdraw(amount){
    // Push a new object to the transactions array with a type of withdraw and the amount withdrawn. 
    // Update the balance 
    // Return 'Successfull withdrew ${amount}. New balance: ${balance}.    
    // If amount to be withdrwn is less than or equal to 0 || greater than the current balance. Return 'Insufficient balance or Invalid amount'.
    if(amount > this.balance || amount <= 0){
        return `Insufficient balance or Invalid amount`;
    }

    this.transactions.push({type: "withdraw", amount: amount})
    this.balance = this.balance - amount;
    return `Successfully withdrew $${amount}. New balance: $${this.balance}`
  }

  checkBalance(){
    // Returns 'Current balance: ${balance}'
    return `Current balance: $${this.balance}`
  }

  listAllDeposits(){
    // Loops through the transactions array and returns all deposits in the format 
    // Deposits: amount, amount ....
    let deposits = [];

    for(let i = 0; i < this.transactions.length; i++){
        let transact = this.transactions[i];
        if(transact.type === 'deposit'){
            deposits.push(transact.amount);
        } 
    } 
    return `Deposits: ${deposits}`;
  }

  listAllWithdrawals(){
    // Withdrawals: amount, amount...
    let withdrawals = [];

    for(let i = 0; i < this.transactions.length; i++){
        let transact = this.transactions[i];
        if(transact.type === 'withdraw'){
            withdrawals.push(transact.amount);
        } 
    } 
    return `Withdrawals: ${withdrawals}`;
  }  
}

let myAccount = new BankAccount(20);
let deposit1 = myAccount.deposit(200);
let depsit2 = myAccount.deposit(500);
let depsit3 = myAccount.deposit(1000);
let withdraw1 = myAccount.withdraw(250);
let withdraw2 = myAccount.withdraw(100)
console.log(myAccount.listAllDeposits());
console.log(myAccount.listAllWithdrawals());
console.log(myAccount.transactions);
