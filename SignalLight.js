// // /* Reverse of a user table */



// // var userTable = prompt("Enter Table Number");


// // if (userTable === "") {
// //     console.log("\nYou Press Ok.\n\nYou do not Provide Table Number")
// // }

// // else if (userTable === null) {
// //     console.log("\nYou Press Cancel.\n\nYou do not Provide Table Number")
// // }

// // else {
// //     var PrintOrder = prompt("Enter how you want to Print:" + "\n a) Ascending Order Press A." + "\n b) Descending Order Press D.  ").toUpperCase();
// //     var a;
// //     if (PrintOrder === "A") {
// //         var tableEndTo = prompt("Enter Last Number til the Table Print :")
// //         for (var i = 1; i <= tableEndTo; i++) {
// //             console.log(userTable + " x " + i + " = " + userTable * i)
// //         }
// //     }
// //     else {
// //         var tableStartFrom = prompt("Enter Number to Print Reverse Table From User Number to 1 ")
// //         for (var i = tableStartFrom; i >= 1; i--) {
// //             console.log(userTable + " x " + i + " = " + userTable * i)
// //         }
// //     }
// // }

// // Ordered Dish Available

// // var userDish = prompt("Which Dish You Prefer to Order?").toUpperCase();
// // var Dishes=["BIRYANI" , "CHICKEN TANDORI" , "NIHARI" , "PAYA", "CHICKEN KARAHI" , "GOSHT"];
// // var flag= false;

// // for(var i=0 ; i <Dishes.length; i++){
// //     if(userDish == Dishes[i]){
// //         console.log("You Ordered "+ userDish);
// //         flag = true;
// //         break;
// //     }
// //     else{
// //         flag = false;
// //     }

// // }

// // if(flag){
// //     console.log(userDish + " Available");
// // }
// // else{
// //     console.log(userDish + " Not Available");
// // }



// // Traffic Light

// // var userData = prompt("Please Enter Color of Light ").toUpperCase();
// // var signalData = ["RED" , "YELLOW" , "GREEN"];

// // for(var i=0 ; i < signalData.length ; i++){
// //     console.log("You Entered "+ userData +" Color")
// //     if(userData ===  "RED"){
// //         console.log("Stop")
      
// //         break;
// //     }
// //     else if(userData === "YELLOW" ){
// //         console.log("Ready to Go")
       
// //         break;
// //     }
// //     else{
// //         console.log("Go Now")
// //        break
// //     }
// // }



// var userData = prompt("Enter Color").toLowerCase();
// var signalData = ["red" , "yellow" , "green"];
// var found = false;
// console.log("You Entered "+userData.toUpperCase()+ " Color")
// for(var i=0 ; i<signalData.length ; i++){

//     if(userData===signalData[i]){
//         found = true;
//         if(signalData[i]==="red"){
//          console.log("Stop")
//          break;
//         }
//         else if(signalData[i]==="yellow"){
//             console.log("Ready To Go")
//           break
//         }
//         else{
//             console.log("Go")
//         }
//          break;
//     }
 
// }
// if (!found){
//       console.log("Entered Wrong Color")
// }





//====================================================================================
//User Account 


// var AccountBalance = 100;
// var maxAttempts = 3;
// var CashWithdrawl;
// var pin = 1234;
// var userpin = false;
// var count=1;

// userpin = prompt("Please Enter Pin")
// if (userpin == pin) {
// CashWithdrawl = parseFloat(prompt("Please Enter Amount"));

// if (CashWithdrawl == null) {
//     if (count === Number(maxAttempts - 2)) {
//         window.close();
//     }
// }
// if (CashWithdrawl == "" || CashWithdrawl == " ") {
//     if (count === Number(maxAttempts - 2)) {
//         window.close();
//     }
// }

// if (CashWithdrawl <= AccountBalance && CashWithdrawl) {
//     AccountBalance = AccountBalance - CashWithdrawl;
//     alert("Cash Withdrawal: " + CashWithdrawl + "\nThanks for Visiting!");
//     console.log("\nWithdrawl Amount", CashWithdrawl + "\n");
//     console.log("Remaining Balance:", AccountBalance);
// }

// else if (CashWithdrawl > AccountBalance) {
//     for (var count = 1; count <= maxAttempts; count++) {
//         if (CashWithdrawl > AccountBalance) {
//             alert("Sorry! You do not have Sufficient Amount in your Account " + count);
//             CashWithdrawl = prompt("Please Re-Enter Amount");
//             if (count >= maxAttempts && CashWithdrawl > AccountBalance) {
//                 alert(" You have Entered too many Attempts. " + count);
//                   window.close()

//             }
//             else if (count <= maxAttempts  && CashWithdrawl <= AccountBalance) {
//             alert("Cash Withdrawal: " + CashWithdrawl + "\nThanks for Visiting!");
//             console.log("\nWithdrawl Amount", CashWithdrawl + "\n");
//             AccountBalance = AccountBalance - CashWithdrawl;
//             console.log("Remaining Balance:", AccountBalance);
//                 break;
//             }
//             // else if(count > maxAttempts){
//             //     alert("Sorry! You have Entered too many Attempts. " + count);
//             //     console.log("Bablu2")
//             //      // window.close();
//             //  }
           

//         }
//         else {
//             AccountBalance = AccountBalance - CashWithdrawl;
//             alert("Cash Withdrawal: " + CashWithdrawl + "\nThanks for Visiting!");
//             console.log("\nWithdrawl Amount", CashWithdrawl + "\n");
//             console.log("Remaining Balance:", AccountBalance);
//             break;

//         }
//     }
// }
// else {
//     //  alert("You do not have sufficient amount in your account");
//     if (count >= maxAttempts - 2) {
//         window.close();
//     }

// }

// }


// else {
//     alert("Invalid Pin")
//     window.close();
// }


