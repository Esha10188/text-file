const prompt = require("prompt-sync")();
let Accounts = []


//===============Function  CreatAccount =============//

const CreatAccount = () =>{
 console.log("=== Creat Account===");

 let name = prompt("Enter your Name: ");
 let CNIC = prompt("Enter your CNIC: ");
 let Phone =  prompt("Enter your Phone Number: ");
 let Address =  prompt("Enter your Address: ");
 let Accounttype = prompt("Enter your Account Type: ");
 let Pin = Number( prompt("Enter your Pin: "));
 let Initialdeposit=Number( prompt("Enter your initial deposit money: "));

    let AccountNumber=Math.floor(Math.random()*90000)+10000;
    let accountExists= Accounts.some(x => x.AccountNumber === AccountNumber);

    while (accountExists) {
    AccountNumber = Math.floor(Math.random() * 90000) + 10000;
    accountExists = Accounts.some(x => x.AccountNumber === AccountNumber);
 }
//=========== Object ==========//

 let newAccount = {
    name: name,
    CNIC: CNIC,
    Phone: Phone,
    Address: Address,
    Accounttype: Accounttype,
    Pin: Pin,
    balance: Initialdeposit,
    AccountNumber: AccountNumber,
    transactions: []
 };
 Accounts.push(newAccount);
 console.log("===== create Account Successfully====");
 console.log(`Your AccontNumber is  ${AccountNumber}`);

}
//============ Function Login ======//

const Login= ()=>{

let attempts = 0;
while(attempts<3){
   let AccountNumber=  prompt("Enter your AccountNumber");
   let Pin=Number( prompt("Enter your pin:"));

   let Account=Accounts.find(x => x.AccountNumber==AccountNumber && x.Pin== Pin);
   if(Account){
      console.log("Account Login Successfully");
      console.log(`Welcome ${Account.name}`);
      return Account;
   }
   else{
      console.log("Invelid Account number or Pin ");
      console.log(`Attempts remaining: ${attempts}`);
      attempts++;
   }
}
    console.log("===== Login Blocked =====");
}

 //============= Function Check Balance =============//

 const Checkbalance= (Account)=>{

        console.log("===== Check Balance =====");

        console.log(`Account Holder: ${Account.name}`);
        console.log(`Current Balance: Rs. ${Account.balance}`);
   
 }
        
    // ============= Function Deposit Money ============= //

const DepositMoney =  (Account) => {

    console.log("===== Deposit Money =====");

    let Amount = Number( prompt("Enter Deposit Amount: "));

        if (Amount > 0) {

            Account.balance += Amount;
            Account.transactions.push({type: "Deposit",amount: Amount,date: new Date().toLocaleString()});

            console.log("===== Deposit Successful =====");
            console.log(`Deposited Amount: Rs. ${Amount}`);
            console.log(`New Balance: Rs. ${Account.balance}`);
            }else {
             console.log("Invalid Amount");
            }
}
// ============= Function Withdraw Money ============= //

const WithdrawMoney =  (Account) => {

    console.log("===== Withdraw Money =====");
    
   
         let Amount = Number( prompt("Enter Withdraw Amount: "));
         if (Amount > 0) {
            if (Account.balance >= Amount) {
                Account.balance -= Amount;
                Account.transactions.push({type: "Withdraw",amount: Amount,date: new Date().toLocaleString()});
                console.log("===== Withdrawal Successful =====");
                console.log(`Withdrawn Amount: Rs. ${Amount}`);
                console.log(`New Balance: Rs. ${Account.balance}`);
               } else {
                       console.log("Insufficient Balance");
                     }
                     }else {
                            console.log("Invalid Amount");
                           }
         
                              
                                 
 }     
 //========= TransferMoney =============//

 const TransferMoney =  (Account) => {
       console.log("===== Transfer Money =====");
       let ReceiverNumber =  prompt("Enter Receiver Account Number: ");
       let Receiver = Accounts.find(x => x.AccountNumber == ReceiverNumber);
          if (Receiver) {
             let Amount = Number( prompt("Enter Transfer Amount: "));
             if (Amount > 0) {
                if (Account.balance >= Amount) {
                    Account.balance -= Amount;
                    Receiver.balance += Amount;
                    Account.transactions.push({type: "Transfer",amount: Amount,to: Receiver.AccountNumber,date:
                      new Date().toLocaleString()});
                    Receiver.transactions.push({type: "Received",amount: Amount,from: Account.AccountNumber,
                      date: new Date().toLocaleString()});
                    console.log("===== Transfer Successful =====");
                    console.log(`Transferred Amount: Rs. ${Amount}`);
                    console.log(`Your New Balance: Rs. ${Account.balance}`);
                     } else {
                              console.log("Insufficient Balance");
                           }
                           } else {
                                    console.log("Invalid Amount");
                                 }
                                 } else {
                                          console.log("Receiver Account not found")
                                       }
}     
   //================== Function Account Details ================//

   const AccountDetails = (Account) => {
            console.log("===== ACCOUNT DETAILS =====");
            console.log(`Name: ${Account.name}`);
            console.log(`CNIC: ${Account.CNIC}`);
            console.log(`Phone: ${Account.Phone}`);
            console.log(`Address: ${Account.Address}`);
            console.log(`Account Type: ${Account.Accounttype}`);
            console.log(`Account Number: ${Account.AccountNumber}`);
            console.log(`Balance: Rs. ${Account.balance}`);
}
 //================= Transection History ===============//

const TransactionHistory = (Account) => { 

        console.log("===== TRANSACTION HISTORY =====");
          if (Account.transactions.length === 0) {
              console.log("No transactions found");
              return;
            }
               for (let transaction of Account.transactions) {
                 console.log(`Type: ${transaction.type}`);
                 console.log(`Amount: Rs. ${transaction.amount}`);
                   if (transaction.to) {
                      console.log(`To: ${transaction.to}`);
                     }
                     if (transaction.from) { 
                         console.log(`From: ${transaction.from}`);
                        }
                         console.log(`Date: ${transaction.date}`);
                         console.log("----------------------------");
                        }
}

//============== UpdateAccount Fnction ==============//

  const UpdateAccount =  (Account) => {
         console.log("===== UPDATE ACCOUNT =====");
         console.log("Update your account information");

         let name =  prompt("Enter New Name: ");
         let Phone =  prompt("Enter New Phone Number: ");
         let Address =  prompt("Enter New Address: ");
         let Accounttype =  prompt("Enter New Account Type: ");

               Account.name = name;
               Account.Phone = Phone;
               Account.Address = Address;
               Account.Accounttype = Accounttype;

                console.log("===== ACCOUNT UPDATED SUCCESSFULLY =====");
                console.log(`Name: ${Account.name}`);
                console.log(`Phone: ${Account.Phone}`);
                console.log(`Address: ${Account.Address}`);
                console.log(`Account Type: ${Account.Accounttype}`);
}


  const ChangePin = (Account) => {

             console.log("===== CHANGE PIN =====");
             let CurrentPin = Number(prompt("Enter Current PIN: "));
               if (CurrentPin === Account.Pin) {
               let NewPin = Number(prompt("Enter New PIN: "));
               let ConfirmPin = Number(prompt("Confirm New PIN: "));
                  if (NewPin === ConfirmPin) {
                  Account.Pin = NewPin;
                  console.log("===== PIN CHANGED SUCCESSFULLY =====");
                  } else {
                          console.log("New PIN and Confirm PIN do not match");
                        }
                        } else {
                                console.log("Incorrect Current PIN");
                              }
}
// =============== Function Calculate Interest =============== //

const CalculateInterest = (Account) => {

    console.log("===== CALCULATE INTEREST =====");

    console.log(`Current Balance: Rs. ${Account.balance}`);

    let Rate = Number(prompt("Enter Interest Rate (%): "));
    let Time = Number(prompt("Enter Time (Years): "));

    let Interest = (Account.balance * Rate * Time) / 100;
    let TotalAmount = Account.balance + Interest;

         console.log("===== INTEREST DETAILS =====");
         console.log(`Interest: Rs. ${Interest}`);
         console.log(`Amount After Interest: Rs. ${TotalAmount}`);
}
// =============== Function Search Account =============== //

const SearchAccount = (Account) => {

    console.log("===== SEARCH ACCOUNT =====");

    let AccountNumber = prompt("Enter Account Number: ");

    let FoundAccount = Accounts.find( x => x.AccountNumber == AccountNumber);

    if (FoundAccount) {

        console.log("===== ACCOUNT FOUND =====");
        console.log(`Name: ${FoundAccount.name}`);
        console.log(`CNIC: ${FoundAccount.CNIC}`);
        console.log(`Phone: ${FoundAccount.Phone}`);
        console.log(`Address: ${FoundAccount.Address}`);
        console.log(`Account Type: ${FoundAccount.Accounttype}`);
        console.log(`Account Number: ${FoundAccount.AccountNumber}`);
        console.log(`Balance: Rs. ${FoundAccount.balance}`);

      } else {

        console.log("Account not found");

      }
}

// =============== Function Delete Account =============== //

const DeleteAccount = (Account) => {

    console.log("===== DELETE ACCOUNT =====");

      if (Account.balance > 0) {
        console.log("Please withdraw your remaining balance first.");
        return;
      }

       let index = Accounts.findIndex( x => x.AccountNumber === Account.AccountNumber );

       Accounts.splice(index, 1);

       console.log("Account Deleted Successfully");
}

// =============== FUNCTION TOTAL ACCOUNTS =============== //

const TotalAccounts = () => {

    console.log("===== TOTAL ACCOUNTS =====");

    console.log(`Total Accounts: ${Accounts.length}`);

}

const Logout = () => {

      console.log("===== LOGOUT =====");
      console.log("You have been logged out successfully.");
      console.log("Thank you for using our Bank Management System.");
}

// =============== DASHBOARD =============== //

const Dashboard = (Account) => {

    let choice;

    do {

        console.log("===== BANK DASHBOARD =====");
        console.log("1. Check Balance");
        console.log("2. Deposit Money");
        console.log("3. Withdraw Money");
        console.log("4. Transfer Money");
        console.log("5. Account Details");
        console.log("6. Transaction History");
        console.log("7. Update Account");
        console.log("8. Change PIN");
        console.log("9. Calculate Interest");
        console.log("10. Delete Account");
        console.log("11. Logout");

        choice = prompt("Enter your choice: ");

        switch (choice) {

            case "1":
                Checkbalance(Account);
                break;

            case "2":
                DepositMoney(Account);
                break;

            case "3":
                WithdrawMoney(Account);
                break;

            case "4":
                TransferMoney(Account);
                break;

            case "5":
                AccountDetails(Account);
                break;

            case "6":
                TransactionHistory(Account);
                break;

            case "7":
                UpdateAccount(Account);
                break;

            case "8":
                ChangePin(Account);
                break;

            case "9":
                CalculateInterest(Account);
                break;

            case "10":
                DeleteAccount(Account);
                return;

            case "11":
                Logout();
                return;

            default:
                console.log("Invalid Choice");
         }

    } while (choice !== "11");
}
// =============== MAIN MENU =============== //

const MainMenu = () => {

    let choice;

    do {

        console.log("===== BANK MANAGEMENT SYSTEM =====");
        console.log("1. Create Account");
        console.log("2. Login");
        console.log("3. Exit");

        choice = prompt("Enter your choice: ");

        switch (choice) {

            case "1":
                CreatAccount();
                break;

            case "2":
                let Account = Login();

                if (Account) {
                    Dashboard(Account);
                }
                break;

            case "3":
                console.log("===== THANK YOU =====");
                console.log("Thank you for using Bank Management System.");
                return;

            default:
                console.log("Invalid Choice");
        }

    } while (choice !== "3");
}

MainMenu();











