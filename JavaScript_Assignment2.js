//==========================================//
                // CHapter#5

//==================================================================================                
// Q#1. Write a program that take two numbers & add them in a new variable.
//    Show the result in your browser. 
//==================================================================================


//+++++++++++ For Addition +++++++++++++//
// var number1 = Number(prompt("Enter 1st numer"));
// var number2 = Number(prompt("Enter 2nd numer"));

// var sum_of_two_numbers=(number1)+(number2);

// alert("Sum of"+ number1+" and" +number2 + "is " + sum_of_two_numbers);

//==================================================================================
// Q#2. Repeat task1 for subtraction, multiplication, division & modulus. 
//==================================================================================


//+++++++++++ For Subtraction +++++++++++++//

// var number1 = (prompt("Enter 1st numer"));
//  var number2 = (prompt("Enter 2nd numer"));
//  var sum_of_two_numbers=(number1)-(number2);
//  alert("Sum of"+ number1+" and" +number2 + "is " + sum_of_two_numbers);


//+++++++++++ For Multiplication +++++++++++++//

// var number1 = (prompt("Enter 1st numer"));
// var number2 = (prompt("Enter 2nd numer"));
//  var Multiplication_of_two_numbers=(number1)*(number2);
//  alert("Multiplication of "+ number1+" and " +number2 + " is " + Multiplication_of_two_numbers);


//+++++++++++ For Division +++++++++++++//

//  var Dividend = (prompt("Enter 1st numer"));
//  var Divisor = (prompt("Enter 2nd numer"));
//   var Division_of_numbers=(Dividend)/(Divisor);
//   alert("When "+ Dividend+" is divided by " + Divisor +", We get "  + Division_of_numbers + " Quotient");


//==================================================================================
// Q#3. Do the following using JS Mathematic Expressions 
//  a. Declare a variable. 
//  b. Show the value of variable in your browser like “Value after variable declaration is: ??”. 
//  c. Initialize the variable with some number. 
//  d. Show the value of variable in your browser like “Initial value: 5”. 
//  e. Increment the variable. 
//  f. Show the value of variable in your browser like “Value after increment is: 6”. 
//  g. Add 7 to the variable. 
//  h. Show the value of variable in your browser like “Valueafter addition is: 13”. 
//  i. Decrement the variable. 
//  j. Show the value of variable in your browser like “Value after decrement is: 12”. 
//  k. Show the remainder after dividing the variable’s value by 3.  
//  l. Output : “The remainder is : 0”. 
//==================================================================================


//  /*a*/   var x ;
//  /*b*/   console.log( "\n Value after variable declaration is " + x );
// /*c*/   x=prompt( "\n what number you want to Assign to x Variable" );
// /*d*/   console.log("\n Initial value: " + x);
// /*e*/   x = ++x;
// /*f*/   console.log("\n Value after increment is: "+  x);
// /*g*/   x = x+7;
// /*h*/   console.log("\n Value after addition is: " + x);
// /*i*/   x = --x;
// /*j*/   console.log("\n Value after decrement is: " + x);
     
// /*k*/   y= (x%3);
//         console.log("\n remainder after dividing the Value of x variable is " + y);
// /*l*/   console.log("\n The remainder is :" + y)





//==================================================================================
// Q#4. Cost of one movie ticket is 600 PKR. Write a script to store ticket price in a variable 
//      & calculate the cost of buying 5 tickets to a movie. Example output:
//==================================================================================

// var cost_of_One_Ticket = Number(600);
// var tickets_to_buy= Number(5);

//alert("\nTotal cost to buy "+ tickets_to_buy +" tickets to a movie is " + cost_of_One_Ticket*tickets_to_buy + ".PKR ");




//==================================================================================
// Q#5. Write a script to display multiplication table of any number in your browser. E.g 
//==================================================================================



//  var TableNumber=prompt("Please Enter The number of Table you Want to Print")


//  if(TableNumber===null ||TableNumber===""){
//     console.log("You Press Ok/Cancel. You do not Provide table Number")
//  }
//  else{
 
//     console.log("Table of " + TableNumber);  

//  for(var i=1; i<11 ; i++){
//        console.log(TableNumber + " x " + i + " = " + TableNumber*i);

//  }
// }
//==================================================================================
// Q#6. The Temperature Converter: It’s hot out! Let’s make a converter based on the steps here. 
//  a.  Store a Celsius temperature into a variable. 
//  b.  Convert it to Fahrenheit & output “NNoC is NNoF”. 
//  c.  Now store a Fahrenheit temperature into a variable. 
//  d.  Convert it to Celsius & output “NNoF is NNoC”. 
//      Conversion Formulae:
//==================================================================================

// var Celsius_Temperature = Number (prompt("PLease Enter a Celsius Temperature you want to Convert into Fahrenheit"));
// Fahrenheit_Temperature = (Celsius_Temperature*(9/5)+32);
// console.log("\n"+ Celsius_Temperature +" C is " + Fahrenheit_Temperature +" F" );

// var Fahrenheit_Temperature = Number (prompt("PLease Enter a Fahrenheit Temperature you want to Convert into Celsius"));

// Celsius_Temperature = (((Fahrenheit_Temperature-32)*5)/9);

// console.log("\n"+ Fahrenheit_Temperature + " F is " + Celsius_Temperature +" C" );



//==================================================================================
//Q#7 Write a program to implement checkout process of a shopping cart system 
//    for an e-commerce website. Store the following in variables
//    a. Price of item 1 
//    b. Price of item 2 
//    c. Ordered quantity of item 1 
//    d. Ordered Quantity of item 2 
//    e. Shipping charges 
//    Compute the total cost & show the receipt in your browser.  
//==================================================================================

// var item_1 = 650;
// var Quantity_Item_1= prompt("item 1 \nPlease Enter Quantity You want to Purchase");
// var item_2 = 100;
// var Quantity_Item_2= prompt("item 2 \nPlease Enter Quantity You want to Purchase");
// var Shipping_Charges = 100;
// console.log( "\nPrice of item 1 is "+ item_1);
// console.log( "\nQuantity of item 1 is "+ Quantity_Item_1);
// console.log( "\nPrice of item 2 is "+ item_2);
// console.log( "\nQuantity of item 1 is "+ Quantity_Item_2);

// console.log( "\nShipping Charges "+ Shipping_Charges);
// console.log("\nTotal Cost of Your Order is "+ ((Quantity_Item_1*item_1)+(Quantity_Item_2*item_2)+Shipping_Charges));

//==================================================================================
//Q#8  Store total marks & marks obtained by a student in 2 variables. 
// Compute the percentage & show the result in your browser 
//==================================================================================

// var Total_Marks=980;
// var Marks_Obtained= 804;

// var Percentage = ((Marks_Obtained/Total_Marks)*100);
// console.log("Total_Marks=980 = " +Total_Marks);

// console.log("Total_Marks=980 = "+Marks_Obtained);
// console.log("Percentage: " + Percentage +" %");


//==================================================================================
//Q#9  Assume we have 10 US dollars & 25 Saudi Riyals. 
//     Write a script to convert the total currency to Pakistani Rupees. 
//     Perform all calculations in a single expression. 
//     (Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee and
//      1 Saudi Riyal = 28 Pakistani Rupee)
//==================================================================================

// var US_Dollars = 10;
// var Saudi_Riyal = 25;
// var Rate_US_Dollars= 104.80;
// var Rate_Saudi_Riyal = 28;

// console.log("Total Currency in Pkr: " +((US_Dollars*Rate_US_Dollars)+(Saudi_Riyal*Rate_Saudi_Riyal)));



//==================================================================================
//Q#10  Write a program to initialize a variable with some number and do arithmetic in following 
//      sequence: 
//          a. Add 5 
//          b. Multiply by 10 
//          c. Divide the result by 2 
//      Perform all calculations in a single expression 
//==================================================================================

// var num= Number(prompt("Enter a number"));
// var Answer = (((num+Number(5))*10)/(2)); 
// console.log(Answer);


//==================================================================================
//Q#11  The Age Calculator: Forgot how old someone is? Calculate it! 
//       a. Store the current year in a variable. 
//       b. Store their birth year in a variable. 
//       c. Calculate their 2 possible ages based on the stored values. 
// Output them to the screen like so: “They are either NN or NN years old”.
//==================================================================================

// var Current_Year= prompt("Please Enter Current Year");
// var Birth_Year= prompt("Please Enter Your Birth Year");
// console.log("You are in the Year of: " + Current_Year);
// console.log("Your Birth Year is: " + Birth_Year)
// console.log("Your Age is: " + (Current_Year-Birth_Year));


//==================================================================================
//Q#12 The Geometrizer: Calculate properties of a circle. 
//      a. Store a radius into a variable. 
//      b. Calculate the circumference based on the radius, and output “The circumference is NN”. 
//      (Hint : Circumference of a circle = 2 π r , π = 3.142) 
//      Calculate the area based on the radius, and output “The area is NN”. 
//      (Hint : Area of a circle = π r2, π = 3.142)
//==================================================================================

// var radius_of_circle = prompt("Enter Radius of Circle");
// console.log("\n The Radius of Circle is "+radius_of_circle);
// var pi=Number(3.142);
// var circumference = ((2*pi*radius_of_circle));
// console.log("\n The Circumference  of Circle is "+circumference);

// console.log("\n Area of a circle is: "+ (pi*radius_of_circle**2) )



//==================================================================================
//Q#13  The Lifetime Supply Calculator: Ever wonder how much a “lifetime supply” of your 
//      favorite snack is?Wonder no more. 
//          a. Store your favorite snack into a variable 
//          b. Store your current age into a variable. 
//          c. Store a maximum age into a variable. 
//          d. Store an estimated amount per day (as a number). 
//          e. Calculate how many would you eat total for the rest of your life. 
//      Output the result to the screen like so: “You will need NNNN to last you until the ripe old age of NN”.
//==================================================================================

// var  Favorite_Snack= prompt("Please Enter Your Favorite Snack");
// console.log("Your Favorite Snack is: " +Favorite_Snack);

// var  Current_Age= prompt("Please Enter Your Current Age");
// console.log("Your Current Age is: " +Current_Age);

// var  Estimated_Maximum_Age= prompt("Please Enter Your Estimated Maximum Age");
// console.log("Your Estimated Age is: " +Estimated_Maximum_Age);

// var  Estimated_Snacks_per_Day= prompt("Please Enter Estimated Snacks per Day.");
// console.log("Estimated Amount of Snacks per day is: " +Estimated_Snacks_per_Day);

// var You_Eat = (((Estimated_Maximum_Age-Current_Age))*Estimated_Snacks_per_Day );
// console.log("You will need " +You_Eat + "  to last you until the ripe old age of " +Estimated_Maximum_Age )






























//==========================================//
                // CHapter#6-9

//==================================================================================                
//Q#1   Write a program to take a number in a variable, do the required arithmetic 
//      to display the following result in your browser: 
//==================================================================================                

// var a = Number(prompt("PLease ENter a number"));
// console.log("\n Result");
// console.log("\n The Value of a is: "+ a);

// console.log("\n=============================");

// a=++a;
// console.log("\n The value of ++a is:" +a);
// console.log("\n Now the value of a is:" +a);



// console.log("\n The value of a++ is:" +a);
// a=a++;
// console.log("\n Now the value of a is:" + a);


// a=--a;
// console.log("\n The value of --a is:" +a);
// console.log("\n Now the value of a is:" + a);



// console.log("\n The value of a-- is:" +a);
// a=a--;
// console.log("\n Now the value of a is:" + a);


//==================================================================================                
//Q#2   What will be the output in variables a, b & result after execution of the following script: 
//          var a = 2, b = 1; 
//          var result = --a - --b + ++b + b--; 
//          Explain the output at each stage: --a; --a - --b; --a - --b + ++b; --a - --b + ++b + b--;
//==================================================================================                

//   var a=2 , b=1;

//   var result = --a - --b + ++b + b--; // result = 1 - 0 + 1 + 1
//   console.log(result)
//   console.log("Value of a : "+a)
//   console.log("Value of b : "+b)


// 1st - Explaination stage: --a;
//==========================

// pehle -1 kare ga phr a ki value get kare ga,  aur calculation perform kare ga, 
// jo result aye ga wo result k vaiable main assign kar de ga.


//  result = --a; 
//  Pehle decremet then assign value to  -1+2 
//  a=1

// 2nd - Explaination stage: --a - --b;
//==========================

// 1st Explaination Stage se 1 aye ga, & "--" ki jagah (-1) aur b ki value get kare ga 
// aur calculation perform kare ga,    
// jo result aye ga wo result k vaiable main assign kar de ga.

//  result = --a - --b;
//  =1-0 
//  console.log(result)
//  result = (-1)+2 - (-1+1);    "--" ki jagah -1 & "+1" value of b.

// 3nd - Explaination stage: --a - --b + ++b;
//=========================


// 1st Explaination Stage se 1 aye ga,
// 2nd Explaination Stage se 0 aye ga, 
// & "++" ki jagah (+1) aur b ki value (+1) get kare ga aur calculation perform kare ga,    
// jo result aye ga wo result k vaiable main assign kar de ga.


//  result = --a - --b + ++b; 
//  =1-0+2
//  console.log(result)
//  result = (-1+2) - (-1-1) + (+1+1)   ;   "--" ki jagah -1 & "+1" value of b.
//  console.log(result) 

// 4th - Explaination stage: --a - --b + ++b + b--;
//==========================
//  1-0+2-0

// 1st Explaination Stage se 1 aye ga,
// 2nd Explaination Stage se 0 aye ga,
// 3rd Explaination Stage se +2 aye ga, 
// &   b ki value (+1) get kare ga aur "--" ki wajah se (-1) kare ga aur calculation perform kare ga,    
// jo result aye ga wo result k vaiable main assign kar de ga.

//  result = --a - --b + ++b; 
//  =1-0+2+0
//  console.log(result) 


//==================================================================================                
//Q#3  . Write a program that takes input a name from user & greet the user. 
//==================================================================================                

//  var UserName = prompt("PLease Enter Your Name");
//  alert( "Hello "+UserName +"!");
//  console.log( "Hello "+UserName +"!");


// Q#4 N/A
//==================================================================================                
//Q#5. Write a program to take input a number from user & display it’s multiplication table
//      on your browser. If user does not enter a new number, multiplication table of 5 
//      should be displayed by default. 
//==================================================================================                

// var UserNumber = prompt("Please Enter a Table Number You Want to Print");
// var DefaultNumber = Number(5);
// if(UserNumber!= null || UserNumber !=undefined ){

//     for( var i=1 ; i<=10; i++){
//        console.log( UserNumber+" x "+i+" = "+UserNumber*i );      
//     } 
// }

// else{

//     for( var i=1 ; i<=10; i++)
//     {
//         console.log( DefaultNumber +" x "+i+" = "+ DefaultNumber*i  );
//     }
// }




//==================================================================================                
//Q#6 Take 
//  a) Take three subjects name from user and store them in 3 different variables. 
//  b) Total marks for each subject is 100, store it in another variable. 
//  c) Take obtained marks for first subject from user and stored it in different variable.
//  d) Take obtained marks for remaining 2 subjects from user and store them in variables. 
//  e) Now calculate total marks and percentage and show the result in browser like this.(Hint: user table) 
//==================================================================================                

// var SubjectA = prompt("Please Enter 1st Subject Name"); 
// var SubjectB = prompt("Please Enter 2nd Subject Name");
// var SubjectC = prompt("Please Enter 3rd Subject Name");
// var TotalMarks = 100;
// var ObtainedMarksSubjectA = Number(prompt("Please Enter Marks of 1st Subject You Obtained"));
// var ObtainedMarksSubjectB = Number(prompt("Please Enter Marks of 2nd Subject You Obtained"));
// var ObtainedMarksSubjectC = Number(prompt("Please Enter Marks of 3rd Subject You Obtained"));
// console.log( "\n Subject "+" TotalMarks "+" Obtained-MArks "+" Marks-Percent  " );

// console.log( "\n"+ SubjectA+"\t" + TotalMarks+"\t" + ObtainedMarksSubjectA+"\t" + ((ObtainedMarksSubjectA/TotalMarks)*100) +"%" );

// console.log( "\n"+ SubjectB+"\t" + TotalMarks+"\t" + ObtainedMarksSubjectB+"\t" + ((ObtainedMarksSubjectB/TotalMarks)*100) +"%" );

// console.log( "\n"+ SubjectC+"\t" + TotalMarks+"\t" + ObtainedMarksSubjectC+"\t" + ((ObtainedMarksSubjectC/TotalMarks)*100) +"%" );

// console.log( "Total Marks"+"\t"+ TotalMarks*3 +"\t"+"\nTotal Obtained Marks " +(ObtainedMarksSubjectA+ObtainedMarksSubjectB+ObtainedMarksSubjectC)+
//  "\t \n" +"Total Percentage "+ ((ObtainedMarksSubjectA+ObtainedMarksSubjectB+ObtainedMarksSubjectC)/(TotalMarks*3) )) ;






























//==========================================//
                // CHapter#6-11
//==================================================================================
//Q#1. Write a program to take “city” name as input from user. 
// If user enters “Karachi”, welcome the user like this: “Welcome to city of lights” 
//==================================================================================

// var CityA = prompt("PLease Enter City").toLowerCase();
// var City = "karachi";
// if(CityA === City ){
//     console.log("Welcome to city of lights");

// }
// else{
//     console.log("You are not in city of lights");

// }



//==================================================================================
//Q#2.  Write a program to take “gender” as input from user. If the user is male, give the message: 
// Good Morning Sir. If the user is female, give the message: Good Morning Ma’am.
//==================================================================================

// var gender1 = "male";

// var User = prompt("PLease Enter Your Gender ").toLowerCase();
// if(User === gender1){
//         console.log("Good Morning Sir");

// }else{ 
//         console.log("Good Morning Ma'am");

// }



//==================================================================================
//Q#3.   Write a program to take input color of road traffic signal from the user & 
//          show the message according to this table:

//==================================================================================

// var color1= "red";
// var color2= "yellow";
// var color3= "green";
// var userColor = prompt("Please ENter Your Color").toLowerCase();
// if(userColor === color1){
//     console.log("Must Stop");

// }
// else if(userColor === color2){
//     console.log("Ready to Move");
// }
// else if(userColor === color3){
//     console.log("Move Now");
// }

// else{
//      console.log("You have entered wrong color");
//  }




//==================================================================================
//Q#4.   Write a program to take input remaining fuel in car (in litres) from user. 
//      If the current fuel is less than 0.25litres, show the message “Please refill the fuel in your car”
//==================================================================================

// var Fuel= 0.25;
// var UserFuel = prompt("PLease Enter Remaining Fuel in Car");
// if(UserFuel<Fuel){
//     console.log("Please refill the fuel in your car");
// }
// else{
//     console.log("You can go some more distance to travel before refill the fuel");
// }

//==================================================================================
//Q#5.  Run this script, & check whether alert message would be displayed or not. Record the outputs. 
//          a. var a = 4; 
//          if (++a === 5){ 
//          alert("given condition for variable a is true"); 
//          }

// b. var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is true"); 
// } 

// c. var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 
// if (c === 13){ 
// alert("condition 2 is true"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 
// if(c === 14){ 
// alert("condition 4 is true"); 
// }

// d. var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 

// e. if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// }

// f. if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// } 

//==================================================================================

//part : a

    //    var a = 4; 
        
    //       if (++a === 5){ 
    //         alert("Part(a): given condition for variable a is true"); 
            
    //     }
        // Explaination:    shown because pre increment of a is adding 1 in value of a, 
        //                  ALert message is shown.
    



//part : b

    //  var b = 82; 
    //      if (b++ === 83){ 
    //         alert("Part(b):given condition for variable b is true"); 
    //       } 

    //      // Explaination:    not shown because post increment , the value is assigned first then add , 
    //      //                  Alert message is not shown




// part: c

            // var c = 12; 
            // if (c++ === 13){ 
            // alert("condition 1 is true"); 
            // } 
            // if (c === 13){ 
            // alert("condition 2 is true"); 
            // } 
            // if (++c < 14){ 
            // alert("condition 3 is true"); 
            // } 
            // if(c === 14){ 
            // alert("condition 4 is true"); 
            // }

            // Explaination:   condition 2 & condition 4 is showing.

            //                 condition # 1 => due to post increment not shows addition on same line. 
            //                  i.e (c++ ===13) means (12++ ===13) . condition 1 is not printing.
            
            //                 condition # 2 => due to post increment from condition # 1 , c becomes 13 , 
            //                  i.e (c ===13) means (13 ===13) . condition 2 is printing.

            //                 condition # 3 => due to pre increment in condition # 3 , c becomes 14 , 
            //                  but here is condition (14 < 14 ) so this will give false and condition 3 is not print.

            
            //                 condition # 4 => due to pre increment in condition # 3 , c becomes 14 , 
            //                  and here is condition (14 === 14 ) so this will give true and condition4 is printing.



// part: d

                //    var materialCost = 20000; 
                //    var laborCost = 2000; 
                //    var totalCost = materialCost + laborCost; 
                //    if (totalCost === laborCost + materialCost){ 
                //    alert("The cost equals"); 
                //    } 
//
//                    // Explaination : if condition's left hand side and right hand side is same, 
//                    //                 so message is print.



//  part: e

//   if (true){ 
//  alert("True"); 
//  } 
 
//  if (false){ 
//  alert("False"); 
//  }
                    
                    // Explaination : first if clause will always run due to else not given, 2nd if wil omitted .  


//part : f

//  if("car" < "cat"){ 
//  alert("car is smaller than cat"); 
// }

                    //Explaination : it is comparing each character place value in alphabetical order, 
                    // so r comes before t and ASCII code for r is smaller then t thats why it shows alert message, 
                    // if r comes after t then the message is not shown.




//==================================================================================
//Q#6.   Write a program to take input the marks obtained in three subjects & total marks. 
// Compute & show the resulting percentage on your page. Take percentage & compute grade as per following table:
//==================================================================================


// var marksObtained=0;
// var TotalMarks = 300;




// var MarksSubjectA = Number(prompt("Please Enter Marks of 1st Subject You Obtained")) ;
// var MarksSubjectB = Number(prompt("Please Enter Marks of 2nd Subject You Obtained"));
// var MarksSubjectC = Number(prompt("Please Enter Marks of 3rd Subject You Obtained"));

/*
    for (MarksSubjectA=-1;MarksSubjectA>100; MarksSubjectA++){
        
    console.log("Please Enter Marks of Subject A again. You ENtered Wrong Number! ")
    var MarksSubjectA = Number(prompt("Please Enter Marks of 1st Subject You Obtained")) ;
    }


    for (MarksSubjectA=-1;MarksSubjectA>100; MarksSubjectA++){
        
    console.log("Please Enter Marks of Subject A again. You ENtered Wrong Number! ")
    var MarksSubjectA = Number(prompt("Please Enter Marks of 1st Subject You Obtained")) ;
    }


    for (MarksSubjectA=-1;MarksSubjectA>100; MarksSubjectA++){
        
    console.log("Please Enter Marks of Subject A again. You ENtered Wrong Number! ")
    var MarksSubjectA = Number(prompt("Please Enter Marks of 1st Subject You Obtained")) ;
    }
*/



// marksObtained = MarksSubjectA+MarksSubjectB+MarksSubjectC;

// if (((marksObtained/TotalMarks)*100)>=80){
//     console.log("Total MArks : "+TotalMarks);
//     console.log("Marks Obtained : "+marksObtained);
//     console.log("Percentage : "+((marksObtained/TotalMarks)*100));
//     console.log("Grade : A-One" )
//     console.log("Remarks : Excellent" )
    
// }


// else if (((marksObtained/TotalMarks)*100)>=70){
//     console.log("Total MArks : "+TotalMarks);
//     console.log("Marks Obtained : "+marksObtained);
//     console.log("Percentage : "+((marksObtained/TotalMarks)*100));
//     console.log("Grade : A" );
//     console.log("Remarks : Good" );
    
// }


// else if (((marksObtained/TotalMarks)*100)>=60){
//     console.log("Total MArks : "+TotalMarks);
//     console.log("Marks Obtained : "+marksObtained);
//     console.log("Percentage : "+((marksObtained/TotalMarks)*100));
//     console.log("Grade : B" );
//     console.log("Remarks : You need to improve" );
    
// }


// else{
//     console.log("Total MArks : "+TotalMarks);
//     console.log("Marks Obtained : "+marksObtained);
//     console.log("Percentage : "+((marksObtained/TotalMarks)*100));
//     console.log("Grade : Fail" )
//     console.log("Remarks : Sorry! " )
    
// }





























//==================================================================================

//Q#7.   Guess game: 
//       Store a secret number (ranging from 1 to 10) in a variable. Prompt user to guess the secret number. 
//       a. If user guesses the same number, show “Bingo! Correct answer”. 
//       b. If the guessed number +1 is the secret number, show “Close enough to the correct answer”. 

//==================================================================================

// var secretNum = 5;
// var userNum = prompt("Guess a number");
// if(userNum>secretNum && userNum != secretNum+1  ){
//     alert("Your guess a greater number! ")
// }

// else if(userNum<secretNum && userNum != secretNum-1 ){
//     alert("Your guess a smaller number! ")
// }

// else if(userNum == secretNum-1   ){
//     alert("Smaller Number - Close enough to the correct answer”! ")
// }

// else if(userNum == secretNum+1 ){
//     alert("Greater Number - Close enough to the correct answer”! ")
// }

// else{
//     console.log("Bingo! Correct answer");

// }



//==================================================================================

//Q#8.  Write a program to check whether the given number is divisible by 3. Show the message to the user 
//       if the number is divisible by 3.
//==================================================================================

// var usernum= prompt("Enter a number");
// if(usernum%3==0){
//     console.log(usernum +" is divisible by 3");
// }
// else{
//     console.log(usernum +" not divisible by 3");

// }




//==================================================================================

//Q#9.  . Write a program that checks whether the given input is an even number or an odd number.

//==================================================================================

// var usernum= prompt("Enter a number");
// if(usernum%2==0){
//     console.log(usernum +" is even");
// }
// else{
//     console.log(usernum +" is odd");

// }



//==================================================================================

//Q#10.  .Write a program that takes temperature as input and shows a message based on following criteria 
//          a. T > 40 then “It is too hot outside.” 
//          b. T > 30 then “The Weather today is Normal.” 
//          c. T > 20 then “Today’s Weather is cool.” 
//          d. T > 10 then “OMG! Today’s weather is so Cool.” 
//==================================================================================


// var userTemperature= prompt("Enter a Temperature but not more than 40 and not less the 10");
// if(userTemperature>=40 && userTemperature<=50 ){
//      alert("It is too hot outside.")
//  }

//  else if(userTemperature>=30 && userTemperature<=39 ){
//      alert("The Weather today is Normal. ")
//  }
//   else if(userTemperature>=20 && userTemperature<=29){
//      alert("Today’s Weather is cool. ")
//  }
//  else if(userTemperature>=10 && userTemperature<=19){
//      alert("OMG! Today’s weather is so Cool. ")
//  }

//  else{
//      alert("You Entered wrong Range of Temperature");

//  }



//==================================================================================

//Q11.  Write a program to create a calculator for +,-,*, / & % 
//          using if statements. Take the following input: 
//          a. First number 
//          b. Second number 
//          c. Operation (+, -, *, /, %) 
//          Compute & show the calculated result to user.

//==================================================================================

// var count=0;
// var WrongOption = 0;
// var user_1st_Num = Number(prompt("Please Enter 1st Number"));
// var user_2nd_Num = Number(prompt("Please Enter 2nd Number"));
// var Selected_Operation = prompt("What Operation You Want to Perform: \n"
//     +" 1) Addition (Press 1) \n   2) Subtraction (Press 2) \n  3) Multiplication (Press 3)  \n    4) Division (Press 4)."
//     +" PLease Write Number.");

// if(Selected_Operation==1){
//     console.log("You have Selected Option#1: Addition");
//     console.log(user_1st_Num +" + "+user_2nd_Num+"  = "+(user_1st_Num+user_2nd_Num) );

// }

// else if(Selected_Operation==2){
//      console.log("You have Selected Option#2: Subtraction");
//     console.log(user_1st_Num +" - "+user_2nd_Num+"  = "+(user_1st_Num-user_2nd_Num) );
// }

// else if(Selected_Operation==3){
//     console.log("You have Selected Option#3: Multiplication");
//     console.log(user_1st_Num +" x "+user_2nd_Num+"  = "+(user_1st_Num*user_2nd_Num) );
// }

// else if(Selected_Operation==4){
//     console.log("You have Selected Option#4: Division");
//     console.log(user_1st_Num +" / "+user_2nd_Num+"  = "+(user_1st_Num/user_2nd_Num) );
// }

// else  
// {
//     alert("You have Selected "+Selected_Operation+" It is Wrong Option.");
//     for(WrongOption=0 ; WrongOption<1; WrongOption++){
//         count++;


//         user_1st_Num = Number(prompt("Please Enter 1st Number"));
//         user_2nd_Num = Number(prompt("Please Enter 2nd Number"));
//         Selected_Operation = prompt("What Operation You Want to Perform: \n"
//         +" 1) Addition (Press 1) \n   2) Subtraction (Press 2) \n  3) Multiplication (Press 3)  \n    4) Division (Press 4)."
//         +" PLease Write Number.");
//         count++;
      
//     }  
//      window.close();  
// }
