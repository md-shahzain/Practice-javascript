// Question no 1:

// alert("Welcome");

// Question no 2:

// alert("Error!: Please enter a valid password")

// Question no 3:

// alert("Welcome to JS Land \n Happy coding")

// Question no 4:

// var userName;

// Question no 5:

// var userName = "Shahzain";

// Question no 6

// var massage = "Hello world"
// alert(massage)

// Question no 7

// var studentName = "Shahzain";
// var studentAge = "16"
// var studentId = "392951"
// var studentCourse = "Modren web and application development"
// alert("Student Name : " + studentName);
// alert("Student Age : " + studentAge);
// alert("Student Roll number : " + studentId);
// alert("Student Course : " + studentCourse);


// Question no 8

// alert("Pizza\nPizz\nPizz\nPiz\nPi\nPi\nP");

// Question no 9

// document.write("I can write HTML content through JavaScript");

// Question no 10

// var birthYear = 2009;
// document.write("My birth year is : " + birthYear);

// Question no 11

// var visitorName = "Ahmmad" 
// var productTitle = "Cap"
// var quantity = "5"

// document.write(visitorName + "  Order  " + quantity + "  " + productTitle + "  On Daraz");

// Question no 12

// var num1 = 5
// var num2 = 9 
// document.write( " Addition : " + num1 + num2); 
// document.write( "</br> Subtraction : " , num1 - num2);
// document.write( "</br> Multiply : " + num1 * num2);
// document.write( "</br> Divide : " + num1 % num2);
// document.write( "</br> Module us : " + num1 / num2);

// Question no 13

// var value;
// document.write("Value after variable declaration is : " + value);
// value = 55
// document.write("</br> Initial value is : " + value);
// value++
// document.write("</br> Value after  increament is : " + value);
// value = 7;
// document.write("</br> Value after  addition is : " + value);
// value--
// document.write("</br> Value after  decrement is : " + value);
// var reminder = value % 3;
// document.write("</br> Value after  Reminder is : " + reminder);

// Question no 14

// var ticketPrice = 600;
// var currency = "PKR" ;
// var calculate = "ticketPrice * 5"
// document.write("Total cost to buy 5 ticket to a movie is : " + ticketPrice + " " + currency);

// Question no 15

// var value = 4 ;
// document.write("4 x 1 = " , value*1);
// document.write("</br> 4 x 2 = " , value*2);
// document.write("</br> 4 x 3 = " , value*3);
// document.write("</br> 4 x 4 = " , value*4);
// document.write("</br> 4 x 5 = " , value*5);
// document.write("</br> 4 x 6 = " , value*6);
// document.write("</br> 4 x 7 = " , value*7);
// document.write("</br> 4 x 8 = " , value*8);
// document.write("</br> 4 x 9 = " , value*9);
// document.write("</br> 4 x 10 = ", value*10);

// Question no 16

// var userName = prompt("Enter your name");
// alert("Hello " + userName);

// Question no 17

// var input = +prompt("Enter a Number" , 5)
// document.write("</br> " + input + " x 1 = " , input*1);
// document.write("</br> " + input + " x 2 = " , input*2);
// document.write("</br> " + input + " x 3 = " , input*3);
// document.write("</br> " + input + " x 4 = " , input*4);
// document.write("</br> " + input + " x 5 = " , input*5);
// document.write("</br> " + input + " x 6 = " , input*6);
// document.write("</br> " + input + " x 7 = " , input*7);
// document.write("</br> " + input + " x 8 = " , input*8);
// document.write("</br> " + input + " x 9 = " , input*9);
// document.write("</br> " + input + "x 10 = ", input*10);

// Question no 18

// for (var i = 1; 1 >= 10; i++) {
//     document.write(i);
// }

// var cityName = prompt("Enter your city");
// cityName.toLowerCase
// if(cityName === "karachi"){
//     alert("Welcome to City of Light")
// }else{
//     alert("welcome to " + cityName)
// }


// Question no 19

// var garder = prompt("Enter your gander")
// garder.toLowerCase
// if(garder === male){
//     alert("Welcome to Sir")
// }else if(garder === female){
//     alert("Welcome to Madam")
// }else{
//     alert("Dafa ho ja")
// }

// Question no 20

// var signal = prompt("Enter Traffic signel color");
// signal.toLowerCase
// if(signal === red){
//     alert("Stop")
// }else if(signal === yellow){
//     alert("Ready to move")
// }else if(signal === Green){
//     alert("Go")
// }else{
//     alert("Invalid color")
// }

// Question no 21

// var fuel = +prompt("Enter fuel");
// if(fuel <= 1){
//     alert("Refil fuel")
// }else{
//     alert("You have enough fuel")
// }

// Question no 22

// var subject1 = +prompt("Enter mark subject 1");
// var subject2 = +prompt("Enter mark subject 2");
// var subject3 = +prompt("Enter mark subject 3");

// var totalMarks = +prompt("Enter Total Marks");

// var obtainMarks =  subject1 + subject2 + subject3 ;

// var percentage = (obtainMarks / totalMarks) * 100;

// var grade ;
// var result ;

// if(percentage >= 80){
//     grade = "A one" ;
//     result = "Excelent"; 
// }else if(percentage >= 70){
//     grade = "A";
//     result = "good"
// }else if(percentage >= 60){
//     grade = "B"
//     result = "you need to improve" 
// }else{
//     grade = "Fail"
//     result = "Sorry"
// }
// document.write("<h3>Mark Sheet</h3>" + "<br />");
// document.write("Total Marks: "+ totalMarks + "<br />");
// document.write("Marks Obtained:" + obtainMarks + "<br />");
// document.write("Percentage: " + percentage.toFixed(2) + "%" + "<br />");
// document.write("Grade: "+ grade + "<br />");
// document.write("Result: " + result + "<br />")

// Question no 23

// // Celsius to Fahrenheit
// var celsius = 25;
// var fahrenheit = (celsius * 9/5) + 32;
// document.write(celsius + "°C is " + fahrenheit + "°F");

// // Fahrenheit to Celsius
// var fahren = 70;
// var cel = (fahren - 32) * 5/9;
// document.write("<br>" + fahren + "°F is " + cel + "°C");


// Question no 24

// var price1 = 650;
// var price2 = 100;
// var quantity1 = 3;
// var quantity2 = 7;
// var shipping = 100;
// var total = (price1 * quantity1) + (price2 * quantity2) + shipping;
// document.write("Total cost of your order is " + total);


// Question no 25;

// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;
// document.write("Percentage: " + percentage + "%");


// Question no 26;


// var usd = 10;
// var riyal = 25;
// var totalPKR = (usd * 104.80) + (riyal * 28);
// document.write("Total Currency in PKR: " + totalPKR);


// Question no 27;

// var number = ((5 + 5) * 10) / 2;
// document.write("Result: " + number);


// Question no 28;

// var currentYear = 2025;
// var birthYear = 2005;
// var age1 = currentYear - birthYear;
// var age2 = age1 - 1;
// document.write("They are either " + age2 + " or " + age1 + " years old.");


// Question no 29;

// var radius = 20;
// var circumference = 2 * 3.142 * radius;
// var area = 3.142 * radius * radius;
// document.write("The circumference is " + circumference);
// document.write("<br>The area is " + area);



// Question no 30;


// var snack = "Chips";
// var currentAge = 15;
// var maxAge = 65;
// var perDay = 3;
// var totalNeeded = (maxAge - currentAge) * 365 * perDay;
// document.write("You will need " + totalNeeded + " " + snack + " to last you until the ripe old age of " + maxAge);

// Question no 31

// var a = 10;
// document.write("The value of a is: " + a + "<br>");

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");


// Question no 32

// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;

// // Step by step:
// --a = 1;
// --b = 0;
// ++b = 1;
// b-- = 1; ("but b become 0 after this");

// result = 1 - 0 + 1 + 1;


// Question no 33

// var name = prompt("Enter username:");
// var Email = prompt("Enter Email:");
// var Password = prompt("Enter Password:");

// alert("Hello" + name + "Welcome");



// Question no 34 

// let number = prompt("Enter a number for multiplication table:" , 5);
// document.write("<h3>Multiplication Table of " + number + "</h3>");

// for( let i = 1; i <= 10; i++ ){
//     document.write(number + "x" + i + "=" + (number * i) + "<br>")
// };

// Question no 34 

// var sub1 = prompt("Enter first subject name:");
// var sub2 = prompt("Enter Second subject name:");
// var sub3 = prompt("Enter Third subject name:");
// var totalMarks  = 100;


// var marks1 = +prompt("Enter marks for " + sub1); 
// var marks2 = +prompt("Enter marks for " + sub2);
// var marks3 = +prompt("Enter marks for " + sub3); 



// var totalObtained = marks1 + marks2 + marks3;
// var percentage = (totalObtained / 300) * 100;

// document.write("<table border='1'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
// document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + marks1 + "</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + marks2 + "</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + marks3 + "</td></tr>");
// document.write("<tr><th colspan='2'>Total</th><th>" + totalObtained + "</th></tr>");
// document.write("</table>");
// document.write("<br>Percentage: " + percentage + "%");


// Qustion no 35

// function welcomeCity() {
//   let city = prompt("1) Enter city name:");
//   if (!city) return alert("No city entered.");
//   city = city.toLowerCase();
//   if (city === "karachi") {
//     alert("Welcome to city of lights");
//   } else {
//     alert("Welcome to " + city.charAt(0).toUpperCase() + city.slice(1));
//   }
// }

// Qustion no 36

// function greetGender() {
//   let gender = prompt("2) Enter your gender (male/female):");
//   if (!gender) return alert("No gender entered.");
//   gender = gender.toLowerCase();
//   if (gender === "male") {
//     alert("Good Morning Sir.");
//   } else if (gender === "female") {
//     alert("Good Morning Ma’am.");
//   } else {
//     alert("Good Morning.");
//   }
// }

// Qustion no 37

// function trafficSignal() {
//   let color = prompt("3) Enter traffic signal color (red/yellow/green):");
//   if (!color) return alert("No color entered.");
//   color = color.toLowerCase();
//   if (color === "red") {
//     alert("Must Stop");
//   } else if (color === "yellow") {
//     alert("Ready to move");
//   } else if (color === "green") {
//     alert("Move now");
//   } else {
//     alert("Invalid color");
//   }
// }

// Qustion no 39

// function checkFuel() {
//   let fuel = parseFloat(prompt("4) Enter remaining fuel in litres:"));
//   if (isNaN(fuel)) return alert("Enter a valid number.");
//   if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
//   } else {
//     alert("You have enough fuel");
//   }
// }

// Qustion no 39

// function checkConditions() {
//   // a.
//   var a = 4;
//   if (++a === 5) alert("a condition is true"); // Will run

//   // b.
//   var b = 82;
//   if (b++ === 83) alert("b condition is true"); // Won’t run

//   // c.
//   var c = 12;
//   if (c++ === 13) alert("condition 1 is true"); // Won’t run
//   if (c === 13) alert("condition 2 is true");   // Will run
//   if (++c < 14) alert("condition 3 is true");   // Won’t run
//   if (c === 14) alert("condition 4 is true");   // Will run

//   // d.
//   var materialCost = 20000;
//   var laborCost = 2000;
//   var totalCost = materialCost + laborCost;
//   if (totalCost === laborCost + materialCost) alert("The cost equals"); // Will run

//   // e.
//   if (true) alert("True");  // Will run
//   if (false) alert("False"); // Won’t run

//   // f.
//   if ("car" < "cat") alert("car is smaller than cat"); // Will run (string comparison)
// }

// Qustion no 40

// function gradeCalculator() {
//   let m1 = parseFloat(prompt("6) Marks obtained in Subject 1:"));
//   let m2 = parseFloat(prompt("Marks obtained in Subject 2:"));
//   let m3 = parseFloat(prompt("Marks obtained in Subject 3:"));
//   let total = parseFloat(prompt("Total marks:"));

//   if ([m1,m2,m3,total].some(isNaN)) return alert("Enter valid marks.");

//   let obtained = m1 + m2 + m3;
//   let percent = (obtained / total) * 100;
//   let grade, remarks;

//   if (percent >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
//   } else if (percent >= 70) {
//     grade = "A";
//     remarks = "Good";
//   } else if (percent >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
//   } else {
//     grade = "Fail";
//     remarks = "Sorry";
//   }

//   alert(
//     `Total Marks: ${total}\n` +
//     `Marks Obtained: ${obtained}\n` +
//     `Percentage: ${percent.toFixed(2)}%\n` +
//     `Grade: ${grade}\n` +
//     `Remarks: ${remarks}`
//   );
// }

// Qustion no 41

// function guessGame() {
//   const secret = Math.floor(Math.random() * 10) + 1; // 1-10
//   let guess = parseInt(prompt("7) Guess the secret number (1–10):"));
//   if (isNaN(guess)) return alert("Enter a number.");

//   if (guess === secret) {
//     alert("Bingo! Correct answer");
//   } else if (guess + 1 === secret || guess - 1 === secret) {
//     alert("Close enough to the correct answer");
//   } else {
//     alert("Wrong guess. The number was " + secret);
//   }
// }

// Qustion no 42

// function divisibleByThree() {
//   let num = parseInt(prompt("8) Enter a number:"));
//   if (isNaN(num)) return alert("Enter a valid number.");
//   alert(num % 3 === 0 ? `${num} is divisible by 3` : `${num} is not divisible by 3`);
// }

// // Qustion no 43

// function evenOrOdd() {
//   let num = parseInt(prompt("9) Enter a number:"));
//   if (isNaN(num)) return alert("Enter a number.");
//   alert(num % 2 === 0 ? "Even number" : "Odd number");
// }

// Qustion no 44

// function temperatureMessage() {
//   let T = parseFloat(prompt("10) Enter temperature:"));
//   if (isNaN(T)) return alert("Enter a temperature.");

//   if (T > 40) {
//     alert("It is too hot outside.");
//   } else if (T > 30) {
//     alert("The Weather today is Normal.");
//   } else if (T > 20) {
//     alert("Today’s Weather is cool.");
//   } else if (T > 10) {
//     alert("OMG! Today’s weather is so Cool.");
//   } else {
//     alert("Even colder weather.");
//   }
// }

// Qustion no 45

// function simpleCalculator() {
//   const op = prompt("11) Enter operator (+, -, *, /, %):");
//   const n1 = parseFloat(prompt("First number:"));
//   const n2 = parseFloat(prompt("Second number:"));
//   if (!op || isNaN(n1) || isNaN(n2)) return alert("Invalid input.");

//   let result;
//   if (op === "+") {
//     result = n1 + n2;
//   } else if (op === "-") {
//     result = n1 - n2;
//   } else if (op === "*") {
//     result = n1 * n2;
//   } else if (op === "/") {
//     result = n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
//   } else if (op === "%") {
//     result = n1 % n2;
//   } else {
//     return alert("Invalid operator");
//   }

//   alert(`Result: ${n1} ${op} ${n2} = ${result}`);
// }


