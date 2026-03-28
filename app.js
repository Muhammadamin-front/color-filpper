// import "math.js"
// let a = 5,b = 10, c = "5";
// const z = a+a;

// const { use } = require("react");

// const { use } = require("react");

// console.log(a!==c)

// let a = 22;
// let b = 10;
// a -= b
// console.log(a)

// let isMarried = true;

// if (man => isMarried){
//     console.log(isMarried)
// }

// && false true = false ;    Va operatori
// || False True = True;      Yoki operatori

// const age = 10;
// const a = age > 18; //False
// const b = age < 20; //True

// console.log(a && b); //False.  bu yerda bitta qiymat false bo'lgani uchun javob false
// console.log(a || b); //True.   bu yerda bitta qiymat true bo'lgani uchun javob true
// console.log( b );

// const htmlPassed = true;
// const cssPassed = false;
// let message = '';

// if(htmlPassed && cssPassed){
// message = 'Siz Bootstrap kursini boshlashingiz mumkin!'
// }else if (htmlPassed || cssPassed){
//     message = 'Iltimos ikkinchi kursni ham tugating'
// }else {
//     message = 'Iltimos birinchi ikkala kursni tugatib chiqing!'
// }

// console.log(message)

// const age = '23';
// console.log(age);
// console.log(Number(age));

// console.log(age + 1);
// console.log(Number(age) + 1);

// const name = 'Madamin';
// console.log(Number(name));
// const name = '';
// if (name) {
//     console.log('Sizning ismingiz ' + name)
// }else {
//     console.log('Iltimos ism kiriting')
// }

//Function declaration
// function evenOrOddDec(number){
//     if(number % 2 ===0){
//         console.log(`${number} is even`)
//     }else{
//         console.log(` ${number} is odd`)
//     }
// }

// evenOrOddDec(3);

//Function expression
// const evenOrOddExp = function(number){
//     if(number % 2 ===0){
//         console.log(`${number} is even`)
//     }else{
//         console.log(` ${number} is odd`)
//     }
// }
// evenOrOddExp(3);

//    //Arrow function
// const evenOrOddArrow = number => {
//     if (number % 2 ===0) {
//         console.log(`${number} is even`)
//     }else{
//         console.log(` ${number} is odd`)
//     }
// }

// evenOrOddArrow(3);

// function maxDec(number1, number2){
//     if(number1 >= number2){
//         return number1;
//     }
//     return number2;
// }

// console.log(maxDec(10, 5))

// function myfunction(num1, num2) {
//     return num1 + num2;
// }

// console.log(myfunction(10, 20));
// const result = myfunction(30, 40);
// console.log(result + 10)

// console.log(kvadrat(2));

// function kvadrat(son) {
//     return son * son;
// }

// console.log(kvadrat(10));

// const kvadrat = function(son) {
//     return son * son;
// }

// console.log(kvadrat(10));

// const kvadrat = son => son * son;

// console.log(kvadrat(10));//100

// const print = () => {
//     console.log("Printing...");
//     console.log("Second printing...");
// };
// print();//Printing...

// const volume = (a, b, c) => a * b * c;

// console.log(volume(1, 2, 3));//6

//Function Declaration
// function evenOrOdd(number){
//     if (number % 2 === 0){
//         console.log(`${number} is even`)
//     }else{
//         console.log(`${number} is odd`)
//     }
// }

// evenOrOdd(3);

//Function expression
// const evenOrOddExp = function(number) {
//     if(number % 2 === 0){
//         console.log(`${number} is even`)
//     }else{
//         console.log(`${number} is odd`)
//     }
// }
// evenOrOddExp(2);

//Arrow function
// const evenOrOddArrow = number =>{
//     if(number % 2 === 0){
//         console.log(`${number} is even`)
//     }else{
//         console.log(`${number} is odd`)
//     }
// }

// evenOrOddArrow(3);

//Function Declaration
// function maxDec(number1, number2) {
//     if (number1 >= number2) {
//         return number1;
//     }
//     return number2;
// }
// console.log(maxDec(21, 5))

//Function expression
// const maxExp = function(number1, number2) {
//     if(number1 >= number2) {
//         return number1;
//     }
//     return number2;
// }

// console.log(maxExp(10,5));

//Arrow function

// const maxArrow = (number1, number2) => {
//     if (number1 >= number2){
//         return number1;
//     }
//     return number2;
// }

// console.log(maxArrow(5,10));
// console.log(maxArrow(15,25));

//Function Declaration
// function reversedDec(number) {
//     const numberStr = String(number);
//     const reversedStr = numberStr.split('').reverse().join('');
//     return Number(reversedStr);
// }
// console.log(reversedDec("15"));

// Exp fun
// const reverseExp = function(number) {
//     const numberStr = String(number);
//     const reversedStr = numberStr.split('').reverse().join('');
//     return Number(reversedStr);
// }
// console.log(reverseExp("15"));

// Arrow Function

// const reverseArrow = number => {
//     const numberStr = String(number);
//     const reversedStr = numberStr.split('').reverse().join('');
//     return Number(reversedStr);
// }

// console.log(reverseArrow(15));

// const mixedArray = ['javascript',2,false,null];
// console.log(mixedArray);

// const helloArray = ['h','e','l','l','o'];

// console.log(helloArray[0]);

// console.log(helloArray[2]);

//Array ga data qo'shish push

// let languages = ['js','java'];
// console.log(languages);

// languages.push('go')
// console.log(languages);

//Array ga data qo'shish unshift
// const languages = ['js','java'];
// console.log(languages);
// languages.unshift('go');
// languages.push('go');
// console.log(languages);

//Swift orqali malumot qo'shish

// const languages = ['js','java','go'];

// languages[1] = 'swift';
// console.log(languages);

//Element o'chirish oxirgisi
// let languages = ['js','java','go','swift'];
// const deleteLanguage = languages.pop();
// console.log(languages);
// console.log(deleteLanguage);

//Element o'chirish boshidan

// const languages = ['js','java','go','swift'];
// const deletedLanguage = languages.shift();
// console.log(languages);
// console.log(deletedLanguage);

// const languages = ['js','java','go','swift'];
// console.log(languages.length);
// const deletedLanguage = languages.shift();
// console.log(languages.length);
// console.log(deletedLanguage);
// console.log(languages.length);
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// let fruit = fruits.at(2);
// console.log(fruits);
//concat()
// const array1 = [1, 4, 11];
// const array2 = [2, 3 ,7];
// const result = array1.concat(array2);
// console.log(array1);
// console.log(array2);
// console.log(result);
// //Find()
// const foundValue = result.find(number => number === 2);
// console.log(foundValue);

// //filter()
// const filterValues = number => number > 5;
// const filteredValues = result.filter(filterValues);
// console.log(filteredValues);

// //map()
// const mapValues = number => 'Son: ' + number;
// const mappedValues = result.map(mapValues);
// console.log(mappedValues); //

// const sortValues = (number1, number2) => number1 - number2;
// result.sort(sortValues);
// console.log(result);

// let user ="Madamin";

// if(user === "Madamin"){
//     console.log("Bu Madamin")
// }else{
//     console.log("Bu kim?")
// }

// let userBalance = 1250;
// const productPrice = 1250;

// if(userBalance >= productPrice) {
//     console.log("Mablag' yetarli")
// }else {
//     console.log("Sizda mablag' yetarli emas")
// }

// const temp = 18;

// if(temp > 20 && temp < 30) {
//     console.log("Havo iliq")
// }else if (temp >= 30){
//     console.log("Havo issiq")
// }else{
//     console.log("Havo sovuqroq")
// }

// scope
// console.log(mode);
// var mode = "screen";
// {
//     var mode = "Screen2"
// }

// let animal = "cat";

// animal = animal + animal;
// console.log(animal);

// console.log(a);
// var a = 100;
// {
//     console.log(a + 1);
//     var a = 200;
// }

// console.log(typeof NaN);
// {
//     var num = 100;
// }

// num = num++;
// console.log(num);
// console.log(num)

// let a = 2000;

// {
//     let a = 20030;
//     console.log(a);
// }

// let user = "Madamin";

// let ticket = true;

// if(user === "Madamin" || ticket){
//     console.log("Kirish mumkin")
// }else{
//     console.log("Kirish mumkin emas")
// }

// const number = 21;

// if(number % 2 === 0){
//     console.log(`${number} is even`)
// }else{
//     console.log(`${number} is odd`)
// }

// console.log(103 % 12);

// const trafficLight = "";

// switch (trafficLight) {
//   case "red":
//     console.log("You can not go");
//     break;
//   case "Green":
//     console.log("You can go");
//     break;
//   case "Yellow":
//     console.log("Prepare to go");
//     break;
//     default:
//         console.log('Traffic Light is broken be careful while crossing the road')
// }

// Tsikl

//While
//Do While
//For
// let number = 1

// while (number < 5) {
// console.log(number);
// number++
// }
// if(true){
//     console.log("If ishladi")
// }else{
//     console.log("Else ishladi")
// }

// if(0 || 0){
//     console.log("Ishladi")
// }
// const numberOfSeries = +prompt('Nechta serial kordingiz?','')

//     const seriesDB = {
//         count:numberOfSeries,
//         series:{},
//         actors:{},
//         genres:{},
//         private: false,
//     }

//     for (let i = 0; i < 2; i++){
//         const a = prompt('Oxirgi korgan serialingiz?','')
//         const b = prompt('Nechi baxo berasiz?', '')
//     }

//     console.log(seriesDB)
// const a = promt('Oxirgi korgan serialingiz?','')
// const b = promt('Nechi baxo berasiz?','')

// const c = promt('Oxirgi korgan serialiongiz?','')
// const d = promt('Nechi baxo berasiz?','')

// seriesDB.series[a] = b
// seriesDB.series[c] = d
// console.log(seriesDB)

// let year = 2021;
// console.log(year);
// console.log(String(year));

// console.log('30'+"20"+5)

// False ko'rinishida keluvchi qiymatlari!
// false
// 0
// "
// undefined
// null
// NaN
// BigInt
// console.log(Boolean(false));
// console.log(Boolean(0));
// console.log(Boolean(''));
// console.log(Boolean(undefined));
// console.log(Boolean(0n));
// console.log(Boolean(null));

// // Truthy ko'rinishida keluvchi qiymatlar!

// console.log(Boolean('Madamin'))
// console.log(Boolean(23))
// console.log(Boolean([]))
// console.log(Boolean({}))
// console.log(Boolean('0'))
// console.log(Boolean('false'))

// const name = ''
// if(name){
//     console.log('Sizning ismingiz:' + ism)
// }else {
//     console.log('Iltimos ism kiriting');
// }
// console.log(myFunction(5, 15));
// function myFunction(num1, num2) {
//     return num1 + num2;
// }
// console.log(myFunction(5, 15)); //20
// console.log(myFunction(55 , 105)); //160
////////////////////////////
// console.log(kvadrat(5));

// function kvadrat(son) {
//     return son * son ;
// }
// console.log(kvadrat(15));
// console.log(kvadrat(10));

// console.log(kvadrat(2))

// console.log(kvadrat(10))

// function kvadrat(son) {
//     return son * son;
// }

// let a = 5;

// switch(a > 0){
//     case true :{
//         console.log()
//         continue;
//     }
// }

// for(let index = 0; index <= 1; indexe++){
//     for(let i = 1; i <= 2; i++)
//         console.log()
// }

// for(let i = 1;i < 2; i++ ){
//     for(let x = 2; x < 4; x++)
//         console.log(x)
// }

// let i = 0;
// while (i <= 10) {
//     sum += i;
//     i++;
// }

// let i = 0;
// while (i < 10) {
//    console.log('Salom Dunyo');
//    if (i % 3 == 1){
//     break;
//    }
//    i++
// }

// let i = 0 ;

// do {
//    console.log('Salom Dunyo');
//    i++;
// } while (i <= 5);
// console.time()
// for(i = 1;i < 1_000_000;i++){

//       console.log(i)

// }
// console.timeEnd()

// let number = 1;

// while (number < 5) {
//   console.log(number);
//   number++
// }
// do{
//       console.log(number)
//       number++
// }while(number <= 5)

// for(number ; number <= 10;number+=2){
//       if(number === 3){
//             continue;
//       }
//       console.log(number)
// }

// const age = 17;

// age < 18 ? console.log("No Access") : console.log('Access')

// for(let i = 0; i < 2; i++){

// }
// let number = -6;

// if(number > 0){
//       console.log('Musbat son')
// }else if(number === 0){
//       console.log('Nolga teng')
// }else{
//       console.log('Manfiy son')
// }

// let age = 15;
// if(age >= 18){
//       console.log('Ruxsat beriladi')
// }else {
//       console.log("Ruxsat yo'q")
// }

// let number = 16;

// if(number % 2 === 0){
//       console.log('Juft son')
// }else {
//       console.log('Toq son')
// }
// let score = 79;

// if(score >= 90 && score <= 100){
//       console.log("A")
// }else if(score >= 80 && score < 90){
//       console.log("B")
// }else if(score >= 70 && score < 80){
//       console.log("C")
// }else {
//       console.log("F")
// }

// let password = 12345;

// let login = "admin";

// if(password == 1234 && login === "admin"){
//       console.log("Succesfully logged in")
// }else{
//       console.log("Login or Password is uncorrect")
// }

// let weekDays = 3;

// switch(weekDays){
//       case 0 :{
//             console.log("Yakshanba")
//             break;
//       }
//         case 1 :{
//             console.log("Dushanba")
//             break;
//       }
//         case 2 :{
//             console.log("Seshanba")
//             break;
//       }
//         case 3 :{
//             console.log("Chorshanba")
//             break;
//       }
//         case 4 :{
//             console.log("Payshanba")
//             break;
//       }
//         case 5 :{
//             console.log("Juma")
//             break;
//       }
//         case 6 :{
//             console.log("Shanba")
//             break;
//       }
// }
// let Month = 10;

// switch(Month){

//         case 1 :{
//             console.log("Fev")
//             break;
//       }
//         case 2 :{
//             console.log("March")
//             break;
//       }
//         case 3 :{
//             console.log("Chorshanba")
//             break;
//       }
//         case 4 :{
//             console.log("Payshanba")
//             break;
//       }
//         case 5 :{
//             console.log("Juma")
//             break;
//       }
//         case 6 :{
//             console.log("Shanba")
//             break;
//       }
//         case 7 :{
//             console.log("Jan")
//             break;
//       }
//         case 8 :{
//             console.log("June")
//             break;
//       }
//         case 9 :{
//             console.log("Jan")
//             break;
//       }
//         case 10 :{
//             console.log("Jan")
//             break;
//       }
//         case 11 :{
//             console.log("Sep")
//             break;
//       }
//           case 12 :{
//             console.log("Jan")
//             break;
//       }

// }

// let button = "W";

// switch (button.toLowerCase()) {
//   case "w": {
//     console.log("Tepaga Yuradi");
//     break;
//   }
// }

// let score = "C";

// switch(score ){
//       case "A" :{
//             console.log("Alooo")
//             break
//       }
//        case "B" :{
//             console.log("Yaxshi")
//             break
//       }
//        case "C" :{
//             console.log("Chidasa bo'ladi")
//             break
//       }
//        case "D" :{
//             console.log("Yomon")
//             break
//       }
//        case "F" :{
//             console.log("Dars ham qilib tur!")
//             break
//       }
// }

// for(i = 1; i <= 10; i++){
//       console.log(i)
// }

// for(i = 1;i <= 50;i++){
//       if(i % 2 === 0){
//             console.log(i)
//       }
// }

// let n = 5;
// let sum = 0;

// for(let i = 1;i <= 5; i++){
//       sum += i;
// }
// console.log(sum)

// const getLargestElement = (array) => {
//     let largest = array[0];
//     for(let i = 1; i < array.length; i++){
//         if(array[i] > largest){
//             largest = array[i];
//         }
//     }
//     return largest;
// }

// const nums = [6, 51, 7, 63, 37, 673, 38, 349, 127];
// const result = getLargestElement(nums);
// console.log(`Eng katta element: ${result}`);

// const heading = document.getElementById('sarlavha');
// heading.textContent = 'Yangi matn';

// const inputEl = document.getElementById('user');
//  inputEl.value = 25;

// const changeHeading = () => {
//     const heading = document.getElementById('heading');
//     heading.textContent = 'Yuborildi!'
//     heading.style.color = 'green';
// }

// const btn = document.getElementById('changeBtn');
// btn.addEventListener('click', changeHeading)

// let username = "";
// {
//     username = window.prompt('Enter your username');

// } while(username === "" || username === null)
// console.log(`Hello ${username}`);

// let loggedIn = false;
// let username;
// let password;

// while (!loggedIn) {
//   username = window.prompt(`Enter your username`);
//   username = window.prompt(`Enter your password`);

//   if(username === "myUsername" && password === "myPassword"){
//     loggedIn = true;
//     console.log("You are logged in")
//   }
//   else{
//     console.log("Invalid credentials! Please try again")
//   }
// }

// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   else{

//       console.log(i);
//   }
// }

// const message = 'Hello outside'

// function logMessage(){
// const message = 'Hello home'

//     console.log(message)
// }
// logMessage()
// console.log(`${message} friend!`)

// function logMessage(message, count){
//     for(let i =0;i < count;i++){
//         console.log(message)
//     }
// }

// logMessage('Hello',3)
// logMessage('Bye',2)

// for(let i = 1; i < 5;i++){
//     console.log("*")
//     for(let j = 1; j <= 3; j++){
//         console.log("A")
//     }
// }

// for(let i = 1; i <= 5;i++){
//     console.log("*")
//     for(let j = 1; j <= i; j++){
//         console.log("#")
//     }
// }

// function getAgeType(age){
//     if(typeof age !== 'number'){
//         return 'Uncorrect age number'
//     }

//     if(age < 1 || age > 125){
//         return 'Such age does not exist'
//     }

//     if( age < 18){
//         return 'Child'
//     }

//     return 'Adult'
// }

// console.log(getAgeType(-10))

// function getSecretMessage(name){
//     if(!name){
//         return
//     }
//     return `seems like i know who you are ${name}`
// }

// console.log(
//     getSecretMessage("")
// )

// function sum(num,num2){

//     return num - num2
// }

// console.log(result)

// console.log(sum(2,3))

// function sum(a, b){
//     return a + b
// }

// function logMessage(){
//     console.log("Hello")
// }

// logMessage()
// function logMessage(){
//     console.log("Bye")
// }
// let logHello = function(){
//     console.log('Hello')
// }
// logHello = function(){
//     console.log('Hello')
// }

// logHello()
// let number = "2"
// console.log(Boolean(number))

// const notifyDoubleClick = () =>{
//     console.log('Element ikki marta bosildi');
// }

// const btn = document.getElementById('btn');
// btn.addEventListener('dblclick', notifyDoubleClick);

// alert("Hello world")

// var name = "Fargona";
// name = "City";

// console.log(name)
// const getRandomNumber = (min, max) => {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// };

// const generate = () => {
//   const minEl = document.getElementById("min");
//   const maxEl = document.getElementById("max");

//   const placeholderEl = document.querySelector("#placeholder");
//   placeholderEl.textContent = getRandomNumber(1, 10);
// };
// const btnEl = document.getElementById("generate");
// btnEl.addEventListener("click", generate);

// const fruits = ['olma','nok','banan','uzum']

// const slicefruits = fruits.slice(1)

// console.log(slicefruits)

// let honaHarorati = 23;
// let tashqiHarorat = 35;

// if(honaHarorati > 28 && tashqiHarorat > 35){
//     console.log("Konditsionerni to'liq quvvatda yoqing!")
// }else if(honaHarorati >= 25 && honaHarorati <= 27){
//     console.log("Harorat maqbul, hech narsa qilmang")
// }else if(honaHarorati >= 20 && honaHarorati <= 24){
//     console.log("Biroz salqin, isitishni yoqing")
// }else if (honaHarorati < 20){
//     console.log("Juda sovuq! Isitgichni yoqing!")
// }else{
//     console.log("Termometr buzilgan haroratni aniqlab bo'lmadi");

// }

// const student = {
//   name: "Ali",
//   course:FrontEnd,
//   price: 500000,
//   paid: 200000,
// };

// student.debt = student.paid - student.price;

// console.log(student);

// const user = {
//   name: "Ali",
//   age: 18,
//   balance: 5000,
//   status: "active",
// };
// for (let key in user) {
//   if (key === "balance") {
//     const result = user[key] > 0? "Balans yetarli":user[key] = 5000
//     console.log(result);
// }
// }

// const card = {
//   phone: 1200,
//   laptop: 2000,
//   headset: 300,
// };

// let result = 0;
// for (let key in card) {
//     if(typeof card[key] == "number"){

//         result = result += card[key];
//     }
// }
// console.log(result);

// const isEven = (num) => num % 2 === 0;
// const numbers = [1,2,3,4,5,6,7,8];
// const evenNumbers = numbers.filter(isEven);
// console.log(evenNumbers);

// const add = x => (y) => x + y;
// const result = add(10)(15);
// console.log(result)

// function createTaxCalculator(taxRate) {
//   return function (productPrice) {
//     return productPrice * taxRate;
//   };
// }

// const educationTax = createTaxCalculator(0.05);
// const transportationTax = createTaxCalculator(0.2);
// const foodTax = createTaxCalculator(0.1);

// console.log(foodTax(1000))

// const add = (x) => (y) => x + y;

// const result = add(10)(20)
// console.log(result);

// const add = (x) => (y) => x + y;
// const x10 = add(10);

// const result = add(10)(20);
// console.log(result);

// function introduce(greeting, hobby) {
//   console.log(
//     greeting + ", my name is " + this.firstname + " " + this.lastname,
//   );
// }
// const person = {
//   firstname: "Madamin",
//   lastname: "Berdiyev",
// };
// introduce.call(person, "Hello", "reading");

// function introduce(greeting, hobby) {
//   console.log(
//     greeting +
//       ", my name is " +
//       this.firstname +
//       " " +
//       this.lastname +
//       " " +
//       " i like " +
//       hobby,
//   );
// }

// const person = {
//   firstname: "Ulugbek",
//   lastname: "Berdiyev",
// };

// introduce.apply(person, ["Hello", "reading"]);

// function introduce(greeting, hobby) {
//   console.log(
//     greeting + ", my name is " + this.firstname + " " + this.lastname,
//   );
// }
// const person = {
//   firstname: "Madamin",
//   lastname: "Berdiyev",
// };

// const introducePerson = introduce.bind(person, "Hello", "reading");
// introducePerson()

// const button = document.getElementById('button');
// // button.classList.toggle("active");
// button.classList.add('btn-success');
// button.classList.remove('btn-danger');

// const hasClass = button.classList.contains("btn-success");
// console.log(hasClass);

// button.style.backgroundColor = "black";
// button.style.color = "white";
// button.style.padding = "20px";
// button.style.borderRadius = "20px";
// button.style.border = "2px";
// border.style.border = "red";

// const arr = ["A","C","J","Q","D","L"];

// const sorted = arr.sort((a, b) => a.localeCompare(b));
// console.log(sorted);

// const total = arr.reduce(function (prevValue, value) {
//   return prevValue + value
// },0);
// console.log(total);

// const talaba = {
//     ism:"Qulpiddin",
//     yosh:25,
//     guruh:456,
// }
// console.log(talaba);
///////////////////////
// const kitob = {
//   name: "Imon",
//   author: "Shayh",
//   price: 120000,
//   pages: 400,
// };
// console.log(
//   "Kitob nomi: " +
//     kitob.name +
//     "\n" +
//     "Muallifi: " +
//     kitob.author +
//     "\n" +
//     "Narxi: " +
//     kitob.price +
//     " so'm \n" +
//     "Sahifalar soni: " +
//     kitob.pages,
// );

/////////////////////////
// const product = {
//   name: "Avatar",
//   price: 250000,
//   miqdori: 3,
// };
// const totalPrice = product.price * product.miqdori;
// console.log(totalPrice);
//////////////////

// const mendaUUU = {
//   name: "Merlin",
//   age: 25,
//   city: "Ferghana",
//   job: "Programming",
// };
// for (let key in mendaUUU) {
//   console.log(key);
//   console.log(mendaUUU[key])
// }

//////////////////////

// const car = {
//   name: "bmw",
//   age: 2021,
//   city: "Germany",
// };
// car.price = "55000$"

// console.log(car);

///////////////////////

// const user = {
//   name: "Ali",
//   age: 25,
//   address: {
//     city: "Farg'ona",
//     zip: 150100
//   }
// };
// const copy = {...user}
// const copy = Object.assign({},user)
// copy.price = 5465
// console.log(copy);

///////////////////////

// const first = {
//   name: "Ajal",
//   age: 25,
//   job:"jobless"
// };

// const second = {
//   name: "Kitsune",
//   age: 26,
// };
// const merged = {
//   ...first,
//   ...second
// };
// console.log(merged);

//////////////////////

// const student = {
//   name: "Ajal",
//   age: 25,
//   job:"jobless",
//   addres:{
//     name:"Qirguli",
//   }
// };
// student.addres.inex = 12120;

// console.log(student);

//////////////////////////

// const student = {
//   name: "Ajal",
//   age: 25,
//   job: "jobless",
//   greeting() {
//     console.log("mening yoshim " + this.age + " da");
//   },
// };
// student.greeting();

///////////////////////

// let numbers = [1,2,3,4,5,6,7,8,9]
// let total = numbers.reduce((bir,ikki)=>{
// return bir * ikki
// },1)
// console.log(total);

// let numbers = arrayFromRange(1, 5);
// console.log(numbers);
// function arrayFromRange(min, max) {
//   let result = [1,];
//   for (let i = min; i <= max; i++)
//     result.push(i);
//   return result;
// }

// let a = 0;
// let b = 1;

// console.log(a);
// console.log(b);
// for(let i = 0; i < 10;i++){
// a + b;
// a = b;
// let c = b;
// return c
// }
// console.log(c);

// let a = 0;
// let b = 1;

// console.log(a); // 0
// console.log(b); // 1

// for (let i = 0; i < 10; i++) {
//   let c = a + b; // yangi son
//   console.log(c);
//   a = b;
//   b = c;
// }

// mixedArr = [1, "hello", 3, "world", 5];

// let filtered = mixedArr.filter((num) => {
//   return typeof num === "number";
// });
// console.log(filtered);

// nums = [1,2,3,4,5]

// let doubled = nums.map(num => num * 2)
// console.log(doubled);

// let numbers = [10,20,30,40]

// let total = numbers.reduce((accum,value)=>{
//     return accum += value
// })
// console.log(total);

// let words = ["banana","apple","cherry","date"]

// words.sort((a,b) => a.localeCompare(b))
// console.log(words);

// let nums = [2,4,6,8,10];
// let isOdd = nums.every(num => num % 2 ==0)
// console.log(isOdd);

// let nums = [3, 5, 7, 2, 9]
// let isEven = nums.every(num => num % 2 == 0);
// console.log(isEven);

// let arr = [10, 20, 30, 40]
// arr.fill(19,1,2)
// console.log(arr)
// 21
// const nums = [1,2,3,4,5,6,7,8,9];
// const filtered = nums.filter(num => num % 2 === 0);
// console.log(filtered)
// 22
// const nums = [1,2,3,4,5,6,7,8,9];
// const doubled = nums.map(num => num * 2);
// console.log(doubled);
// 23
// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const total = nums.reduce((accum, value) => {
//   return accum + value;
// }, 0);
// console.log(total);
// 24
// const nums = [5, 4, 3, 2, 1, 6, 7, 8, 9];
// const fixed = nums.sort((a, b) => a - b);
// console.log(fixed);
// const harflar = ["a", "d", "x", "b", "c"];
// const sorted = harflar.sort((a,b)=> a.localeCompare(b))
// console.log(sorted);
// 26
// const students = [
//   { name: "Ali", age: 17 },
//   { name: "Vali", age: 19 },
//   { name: "Hasan", age: 18 },
//   { name: "Husan", age: 21 },
//   { name: "Zarina", age: 16 },
//   { name: "Madina", age: 22 },
// ];
// const result = students
//   .filter((student) => student.age > 18)
//   .map((student) => student.name);

// console.log(result);
// 27

// const nums = [5, 4, 3, 2, 1, 6, 7, 8, 9];

// const first = [...nums,...nums];
// console.log(first);

// 1
// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// const doubled = nums.map(num => num * 2)
// console.log(doubled);
// 2
// const harflar = ["a", "d", "x", "b", "c"];
// const toUpperCase = harflar.map(char => char.toUpperCase());
// console.log(toUpperCase);
// 3
// const nums = [1, 2, 0, 4, -5, 6, -7, 8, -9];
// const musbat = nums.filter(num => num > 0);
// console.log(musbat);
// 4
// const nums = [1, 2, 0, 4, -5, 6, -7, 8, -9];
// const arrLength = nums.length;
// console.log(arrLength);
// 5
// const nums = ["AA", 2, 0, 4, -5, 6, -7, 8, -9];
// console.log(nums[0]);
// 6
// const nums = ["AA", 2, 0, 4, -5, 6, -7, 8, 99];
// console.log(nums.at(-1));
// 7
// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const total = nums.reduce((accum, value) => {
//   return accum + value;
// }, 0);
// console.log(total);

// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let result = 0;
// const total = nums.map((num) => {
//   return (result += num);
// });
// console.log(result);
// 8
// const names = ["dilorom", "madina", "sarvinoz", "ziyoda"];

// const result = names.map(
//   (name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(),
// );

// // console.log(result);

// const names = ["dilorom", "madina", true, 12];

// names.forEach(function(num){
//   console.log(typeof num)
// })

// const arr = ["olma", "banan", "anor"];

// for (let i in arr) {
//   console.log(i , arr[i]);
// }

// const user = {
//   name: "Ali",
//   age: 20,
// };

// for (let key in user) {
//   console.log( key);
// }

// const arr = ["olma", "banan", "anor"];

// const result = arr.includes("olama")
// console.log(result);

// const arr = ["olma", "banan", "anor"];

// for (let item of arr) {
//   console.log(item);
// }

// const name = "Miurjek";
// console.log(name);

// function callFriend(callback) {
//   console.log("Do'stimga qo'ng'iroq qilyapman...");
//   callback();
// }

// function speak() {
//   console.log("Salom, qalaysan?");
// }

// callFriend(speak);

// function firstFucn(order) {
//   console.log("Men birinchi.....");
//   order();
// }
// function second() {
//   console.log("Men ikkinchi.....");
// }
// firstFucn(second);

// for (let i = 1; i <= 15; i++) {
//     let line = '';

//     // Bo'sh joylar
//     for (let j = 1; j <= 15 - i; j++) {
//         line += ' ';
//     }

//     // Yulduzlar
//     for (let k = 1; k <= 2 * i - 1; k++) {
//         line += '*';
//     }

//     console.log(line);
// }

// function myFunction(...a) {
//   let total = 0;
//   for (let num of a) {
//     total += num;
//   }
//   return total;
// }
// console.log(myFunction(12,32,11));
// let result = "";
// function maxNumbers(...nums) {
//   result = Math.max(...nums);
//   return result;
// }
// maxNumbers(1, 2, 3, 4, 5);
// console.log(result);

// const first = (callback) => {
//   console.log("Birinchi......");
//   callback();
// };
// const second = () => {
//   console.log('ikkinchi');
// };

// first(second);

// function greeting(callback) {
//   console.log("Hello");
//   callback();
// }
// function call() {
//   console.log("Bye");
// }
// greeting(call)
// call()

//Object destruktizatsiya
// const person = {
//   name: "Berdiboy",
//   year: 2000,
//   job: "Frontend developer",
//   hobbies: {
//     sport: "Football",
//     games: "Cs Go",
//   },
//   sayHello: function(){
//     console.log(`${this.name} ${"Salom"}`);

//   }
// };

// person.sayHello()

// const {name,job} = person
// console.log(name);
// console.log(job);

// colors.push("yellow");
// colors.shift()
// const berown = colors.shift("brown")

// console.log(colors.length);

// for (let i of colors) {
//   console.log(i);
// }
// colors.forEach((num) => {
//   if (num == "red") {
//     console.log("bu qizil");
//   } else {

//   }
// });

// const colors = ["red", "blue", "black"];
// colors[3] = "yellow"
// colors.forEach((item, index, array) => {

//     console.log(`${index + 1}:${item}`);

// });

// const social = ["youtbe", "twitter", "instagramm"];

// social.every(value => value ==='string')

// const filtered = social.filter((nam) => {
//   if (nam === "string") {
//     console.log(1);
//   }
// });
// console.log(filtered);

// const sorter = social.sort((a, b) => a.localeCompare(b));
// console.log(sorter);

// let arraysoc = social.split(', ');
// arraysoc = arraysoc.join(" * ");
// console.log(arraysoc);
//////
// let text = "JavaScript dasturlash tili";
// let length = text.length + 1;

// console.log(length);
//////
// let text = "Salom Dunyo";
// let upper = text.toUpperCase();
// let lower = text.toLowerCase();

// console.log(upper); // SALOM DUNYO
// console.log(lower);
///////

// let text = "JavaScript - eng yaxshi til";
// let result = text.slice(7,15)

// console.log(result);
// ///////
// let text = "Men Python tilini o'rganyapman";
// let result = text.replace("Python","Javascript")
// // kodingizni yozing - Python'ni JavaScript ga almashtiring

// console.log(result);

// let text = "   Salom Dunyo   ";
// let result = text.trim()

// console.log(result); // "Salom Dunyo"
// console.log(result.length); // 11
///////

// let text = "JavaScript dasturlash";
// let index = text.indexOf("a")

// console.log(index); // 1

///////

// let text = "Men JavaScript dasturlash tilini o'rganyapman";
// let words = text.split(" ")
// let wordCount = words.length
// console.log(words);
// console.log(wordCount);

//////
// let text = "Men Python va JavaScript o'rganyapman";
// let hasJavaScript = text.includes("JavaScript")

// console.log(hasJavaScript); // true

/////

// let number = 7.6;
// let rounded = Math.round(number);
// let floored = Math.floor(number);
// let ceiled = Math.ceil(number)

// console.log(rounded); // 8
// console.log(floored); // 7
// console.log(ceiled); // 8
/////
// let a = 15;
// let b = 45;
// let c = 30;
// let d = 25;
// let max = Math.max(a, b, c, d);
// let min = Math.min(a, b, c, d);

// console.log(max);
// console.log(min);

// ### Topshiriq 11: Tasodifiy son (random)

// let random = Math.random((1, 100) * 100);
// let fixed = Math.round(random);

// console.log(fixed);

// let radius = 5;

// let area = Math.PI * Math.pow(radius,2);

// console.log(Math.floor(area));

// const str = "Javoh";

// console.log(...str);

////////////////////////////Mavzu////////////////////////////
// const str = "Dilorom"
// const array = [1, 2, 3, 4, "jamal", "Asad"];
// const array2 = [...array];
// const array = [1, 2, 3, [4, 5, 6]];
// const array2 = [...array, array2];

// console.log(...array);
// tpz - Temporary Dead Zone ;

// const array = ["Asilbek", "Negmat"];
// const array2 = ["Asilbek2", "Negmat2"];
// const res = [...array, ...array2];
// console.log(res.length);

// const student = {
//   name: "Asil",
//   age: 25,
//   addres: "Qirguli",
//   balance: undefined,
// };

// const studen = {
//   name: "Qasil",
//   age: 22,
//   addres: "Mirguli",
// };

// const res = { ...studen, ...student };
// console.log(res);

// const obj1 = {a:1,b:2};
// const obj2 = {...obj2,...obj2};
// console.log(obj2);

// function myFunction(...params) {
//   console.log(params);
// }

// myFunction(1, 2, 3, 4, 5, 6, 7, 8, 9);

// Res Destruction
// const nam = [1,2,3]
// const [a,...nam] = [1, 2, 3];
// console.log(nam);

// const [[a],...b] = [[1], [2], 3, 4];
// console.log(a,b);

// const [a, b = 2] = [22];

// console.log(a,b);
// 1
// const a = [1, 2];
// const b = [3, 4];
// const c = [...a, ...b];
// natija: [1, 2, 3, 4]
// console.log(c);
// 2
// const nums = [10, 20, 30];
// const copy = [...nums];
// console.log(copy);

// spread orqali copy qiling
// 3
// const arr = [2, 3, 4];

// const result = [1, ...arr];
// console.log(result);
// 4
// const fruits = ["apple", "banana"];
// const lastEl = [...fruits, "orange"];
// console.log(lastEl);

// 5
// const user = { name: "Ali" };
// const info = { age: 20 };

// const together = {...user,...info}
// console.log(together);
// 6
// const car = { brand: "BMW", year: 2022 };

// const copy = {...car}
// console.log(copy);

// 7
// const person = { name: "Hasan" };
// const newProperty = {...person,age:25}
// console.log(newProperty);

// 8
// const numbers = [3, 7, 2, 9];
// const max = Math.max(...numbers);
// console.log(max);

// 9.   Bajarilmadi
// function sum(...nums) {
//   let total = 0;

//   for (let num of nums) {
//     total += num;
//   }

//   return total;
// }

// console.log(sum(1, 2, 3, 4)); // 10

// 10

// const arr = [10, 20, 30, 40];

// const [first, ...rest] = arr;

// console.log(first); // 10
// console.log(rest);  // [20, 30, 40]
// 11

// const user = { name: "Ali", age: 20, city: "Tashkent" };
// // name alohida, qolganlari rest bo‘lsin

// const {a,...user} = user

// const user = { name: "Ali", age: 20, city: "Tashkent" };

// const { name, ...rest } = user;

// console.log(name); // "Ali"
// console.log(rest); // { age: 20, city: "Tashkent" }

// const user = { name: "Ali", age: 20, city: "Tashkent" };

// const {name,age} = user;
// console.log(name);
// console.log(age);
// console.log(user);
// let total = 0;
// function myFunct(...nums) {
//   total += nums;
//   return total
// }
// myFunct(10, 20)
// console.log(total);

// let array = [1,2,3,4,5];

// const  array2 = [...array]
// console.log(array2);

// let text = "JavaScript dasturlash tili";
// let length = text.length + 1

// console.log(length);

// let text = "Salom Dunyo";
// let upper = text.toUpperCase();
// let lower = text.toLowerCase();
// console.log(upper); // SALOM DUNYO
// console.log(lower); // salom dunyo

// let text = "JavaScript - eng yaxshi til";
// let result = text.slice(7,15)

// console.log(result); // "ipt - en

// let text = "Men Python tilini o'rganyapman";
// let result = text.replace("Pyhton","Java");

// console.log(result); // "Men JavaScript tilini o'rganyapman"

// let array = [1, 2, 3, 4];
// let copy = [...array];
// array.push(5);
// console.log(array);

// let [first,...rest ] = array;
// console.log(rest);

// let [a, ...b] = array;
// console.log(a,b);

// let user = {
//   name: "Ali",
//   age: 25
// };

// let{age:yosh}=user

// // let {name:ism}=user
// console.log(yosh); // Ali

// let {name,age} = user

// console.log(name); // Ali
// console.log(age); // 25

// let nums = [1,2,3,4,5];
// let[first,...others] = nums;

// let newArr=[...others,50];
// console.log(newArr);

// let a = [1,2];
// let b = [3,4];
// let c = [...a,b];
// console.log(c);

// let arr = [10, 20, 30];

// let [a,b,c] = arr;

// console.log(a,b,c);

// let colors = ["red", "green", "blue"];

// let [,second] = colors;
// console.log(second);

// let nums = [5];

// let [a, b = 100] = nums;
// console.log(nums);

// if (nums.length < 2) {
//   nums.push(100);
// }
// console.log(nums);

// let a = [1, 2];
// let b = [3, 4];

// let c = [...a,...b]
// console.log(c);

// let nums = [5, 6, 7];
// let copy = [...nums];
// console.log(copy);

// let arr = [2, 3, 4];

// let added = [1, ...arr];
// console.log(added);

// let arr = [10, 20, 30];

// let [a, b = 15, ...rest] = arr;

// console.log(b);

// let arr = [10, 20, 30];
// let [first, ...rest] = arr;

// let added = [first, 15, ...rest];
// console.log(added);

// function myFunc(...rest) {
//  return rest.reduce((bir, ikki)=> bir + ikki)
// }
// console.log(myFunc(1, 2, 3, 4));

// function myFunc(...rest) {
//   return rest.reduce((bir, ikki) => bir + ikki);
// }
// console.log(myFunc(1, 2, 3, 4));

// const {username:user} = {
//     username:"Java",
//     password:"1234",
// }

// console.log(user);

// const {director:{namee}} = {
//     name:"jaja",
//     last:"koko",
//     director:{
//         namee:"jojo"
//     }
// }
// console.log(namee);

// const colors = ['red', 'green', 'blue', 'yellow'];

// const [first,second] = colors;

// console.log(first);

// const numbers = [1, 2, 3, 4, 5, 6];

// const [a,,c,,e,] = numbers;

// const arr = [[1,2,3],[4,5,6] ];

// const arr2 = [[...arr[0],...arr[1]]]

// console.log(...arr2);

// const response = {
//     status:"success",
//     statusCode:200,
// };

// const obj = {
//     statusCode:400,
//     ...response
// };
// console.log(obj);

// const responses = {
//     status:"success",
//     statusCode:200,
//     status:"Nosuccess"
// };
// console.log(responses);

// const colors = ['red', 'green', 'blue', 'yellow'];

// let [red,green] = colors;

// console.log(red,green);

// const numbers = [1, 2, 3, 4, 5, 6];

// let [first,,third,,five] = numbers;
// console.log(first,third,five);

// const fruits = ['apple', 'banana', 'orange', 'mango', 'grape'];

// let [first,...rest] = fruits;

// console.log(first,rest);

// const data = ['John',];

// let [first,second = "unknown" ] = data;

// console.log(first,second);

// const matrix = [[1, 2], [3, 4], [5, 6]];

// let [[first],[,second]] = matrix
// console.log(first,second);

// let a = 5;
// let b = 10;

// [a,b] = [b,a];

// console.log(a,b);

// const user = {
//   name: "Ali",
//   age: 25,
//   city: "Tashkent",
// };

// let { name, city } = user;

// console.log(name, city);

// function getCoordinates() {
//   return [40.7128, -74.006];
// }

// const [long, attitude] = getCoordinates();
// console.log(long);

// const person = {
//   firstName: "Sardor",
//   lastName: "Rahimov",
// };

// let { firstName: name, lastName: last } = person;
// console.log(name,last);

// const {
// company_name,founded_year,director:{first_name:fname}
// } = {
//     company_name:"Paxtachi",
//     founded_year:2022,
//     director:{
//         first_name:"Javlon",

//     }
// }

// console.log(fname);
// let obj = {
//     code:null,
//     message:"bad",
// }

// obj = {...obj,message:"Good",code:2020}

// console.log(obj);

// const book = {
//   title: "JavaScript Guide",
//   author: "John Doe",
//   year: 2023,
//   pages: 350,
//   publisher: "Tech Books",
// };

// const { title, author, ...others } = book;

// console.log(others);

// const response = {
//   success: true,
//   data: {
//     user: {
//       id: 1,
//       username: 'coder_uz',
//       profile: {
//         fullName: 'Muhammad Ali',
//         email: 'ali@example.com'
//       }
//     },
//     posts: [
//       { id: 1, title: 'First Post' },
//       { id: 2, title: 'Second Post' }
//     ]
//   }
// };

// const key = 'username';
// const user = {
//   username: 'admin',
//   password: 'secret123'
// };

// const {[key]:name} = user

// console.log(name);

// function getUser() {
//   return {
//     id: 5,
//     name: 'Kamola',
//     email: 'kamola@mail.uz',
//     role: 'admin'
//   };
// }
// let {name,role} = getUser()
// console.log(name,role);

// const students = [
//   { name: 'Aziz', grade: 90 },
//   { name: 'Malika', grade: 85 },
//   { name: 'Bobur', grade: 95 }
// ];

// let [{name,},{grade}] = students
// console.log(name,grade);

// const prefix = "user";
// const data = {
//   user_name: "Jasur",
//   user_age: 30,
//   user_city: "Buxoro",
// };

// let {
//   [`${prefix}_name`]: name,
//   [`${prefix}_age`]: age,
//   [`${prefix}_city`]: city,
// } = data;

// console.log(name,age,city);

// const cart = {
//   items: [
//     {
//       product: { id: 1, name: "Phone", price: 500 },
//       quantity: 2,
//     },
//     {
//       product: { id: 2, name: "Laptop", price: 1200 },
//       quantity: 1,
//     },
//   ],
//   total: 2200,
//   discount: 200,
//   user: {
//     name: "Shohruh",
//     address: {
//       city: "Tashkent",
//       district: "Chilonzor",
//     },
//   },
// };

// let {
//   items: [
//     {
//       product: { name, price },
//       quantity,
//     },
//   ],
//   total,
//   discount,
//   user: {
//     address: { city },
//   },
// } = cart;

// total = price * quantity;

// console.log(`Mahsulot: ${name} \nNarxi: ${price} \nMiqdori: ${quantity} \nUmumiy summa: ${price * quantity} \nChegirma: ${discount} \nYakuniy summa: ${price * quantity - discount} \nShahar: ${city}
//  `);

// const employees = [
//   { name: "Ali", salary: 5000, department: "IT" },
//   { name: "Zarina", salary: 6000, department: "HR" },
//   { name: "Bobur", salary: 5500, department: "IT" },
// ];

// for (let { name, salary, department } of employees) {
//   console.log(`Hodim ismi: ${name} Maoshi: ${salary} Ish joyi: ${department}`);
// }

// const colors = ["red", "green", "blue"];

// let price = 200000;
// let customer = "vip";

// if (customer === "vip") {
//   console.log(price - price * 0.2);
// } else if (customer === "regular") {
//   console.log(price - price * 0.1);
// } else if (customer === "new") {
//   console.log(price);
// }else{
//     console.log("Xato mijoz turi");

// }

// let username = "admin";
// let password = "1234";
// let role = "super";

// if (username == "admin") {
//   if (password == "1234") {
//     if (role == "super") {
//         console.log("Super admin");

//     } else {
//       console.log("Oddiy admin");
//     }
//   } else {
//     console.log("parol xato");
//   }
// } else {
//   console.log("User topilmadi");
// }

// let arr = [10, 20, 30, 40];

// for (let i = 0; i < arr.length ; i++) {
//   console.log(arr[i]);
// }

// for (let i = 1; i <= 10; i++) {
//   console.log(i);

//   if (i === 5) {
//     console.log("Topildi");
//     break;
//   }
// }

// for (let i = 1; i <= 3; i++) {
//   for (let j = 1; j <= 3; j++) {
//     console.log(j += i);
//   }
// }

// let count = 0;

// for (let i = 0; i < 5; i++) {
//   count += 1;
// }

// console.log(count);

// let i = 1;

// while (i <= 10) {
//   if (i === 5) {
//     i++;
//     continue;
//   }
//   console.log(i);
//   i++;
// }

// for(let i = 1; i <= 10;i++){
//     if(i === 5){
//         continue;
//     }
//     console.log(i);
// }

// let nums = [1, 2, 3, 4, 5, 6];
// let evens = [];

// for (let i = 0; i < nums.length  ; i++) {
//   if (nums[i] % 2 === 0) {
//     evens.push(nums[i]);

// }
// }
// console.log(evens);

// let total = 0;

// for (let i = 1; i <= 5; i++) {
//   for (let j = 1; j <= i; j++) {
// }
// total += i;
// }

// console.log(total);

// let numbers = [10, 20, 30, 40];
// let max = 0;

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] > max) {
//       max = numbers[i] ;

// }
// }

// console.log(max);

// let str = "Javascript";
// let reversed = "";

// for (let i = 0; i <= str.length - 1; i++) {
//   reversed += str[i];
// }

// console.log(reversed);

// let str = "Javascript";
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   reversed += str[i];
// }

// console.log(reversed); // "tpircsavaJ"

// let user = { name: "Ali", age: 25 };
// let copy = {...user};

// user.age = 30;

// console.log(copy);

// function sum(a, b) {
//   return a + b;
// }

// let result = sum(2,0);
// console.log(result);

// let arr = [1, 2, 3, 4, 5];

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     arr.splice(i,1);
//   }
// }

// console.log(arr);

// function factorial(n) {
//   if (n === 0) {
//     return 1;
//   } else {
//     return n * factorial(n - 1); 20/60/120/120
//   }
// }

// console.log(factorial(5));

// let a = 0.2 + 0.1;

// console.log(a == 0.3);

// for (let i = 1; i < 5; i++) {
//   console.log(i);
// }

// let i = 0;
// while (i < 5) {
//   console.log(i);
//   i+=1
// }

// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//   sum += i;
// }
// console.log(sum);

// let arr = [,10, 20, 30];

// console.log(arr[3]);

// let arr = [1, 2, 3, 4];
// for (let i = 0; i < arr.length - 1; i++) {
//   arr.splice(i, 1);
// }
// console.log(arr);

// let arr = [1,2,4,5];
// arr.splice(2,0,3)

// console.log(arr);

// function getFunction() {
// return [40.3231,34.2343]
// }
// let [a] = getFunction()
// console.log(a);

// const user = {
//   name: "Ali",
//   age: 25,
//   address: {
//     city: "Tashkent",
//     country: "Uzbekistan",
//   },
// };
// const {
//   address: { country: davlat },
// } = user;

// console.log(davlat);

// const student = {
//   name: "Ajal",
//   age: 25,
//   job: "jobless",
//   address: {
//     index: [1,2,3],
//     city: "Tashkent",
//   },
// };

// const {name,...res} = student;

// console.log(res,name);
// const { address: { index: [uchinchi] },
// } = student;
// console.log(uchinchi);

// const response = {
//   success: true,
//   data: {
//     user: {
//       id: 1,
//       username: 'coder_uz',
//       profile: {
//         fullName: 'Muhammad Ali',
//         email: 'ali@example.com'
//       }
//     },
//     posts: [
//       { id: 1, title: 'First Post' },
//       { id: 2, title: 'Second Post' }
//     ]
//   }
// };

// const {success,data:{user:{profile:{fullName}},posts:[first]}} = response;

// console.log(success,fullName,first);

// const arr = [1, 2, 3, 4, 5, 6, 7];

// // let [a,b,c,d] = arr;
// function sumCheck(...arr) {
//     let sum = 0;
//   for (let i of arr) {
//     sum = sum += i;
// }
// return sum;
// }
// sumCheck(...arr);
// console.log(sum);

// const arr = [1, 2, 3, 4, 5, 6, 7];

// function sumCheck(...numbers) {
//   let sum = 0;

//   for (let i of numbers) {
//     sum += i;
//   }

//   return sum;
// }

// const result = sumCheck(...arr);
// console.log(result); // 28

// const arr = [1, 2, 3, 4, 5, 6,8,9, 7, 6, 78];

// function sumCheck(...numbers) {
//   let sum = 0;

//   for (let i = 0; i <= numbers.length; i++) {
//     if (i <= 4) {
//       sum += i;
//     }
//   }

//   return sum;
// }

// const result = sumCheck(...arr);
// console.log(result);

// console.log(typeof("2") + 1);

// function getF() {
//   let a = 2;
//   return ;
// }

// const data = getF();
// console.log(data);

// console.log(typeof console.log);

// const [a,b,...c] = [1,2,3,4,5];

// console.log(c);
// const a = 205;

// const {
//   a: d,
//   b,
//   c,
// } = {
//   a: 1,
//   b: 2,
//   c: 3,
// };

// console.log(...[[123],[]]);

// for (let i = 1; i <= 15; i++) {

//   console.log(i);
// }

// console.log(this);
// Browser’da → window
// Node.js → {} (global object emas, module context)

// function test() {
//   console.log(this);
// }
// test();
// Browser → window
// Node.js → undefined (strict mode)

// const user = {
//   name: "Ali",
//   greet() {
//     console.log("Salom, " + this.name);
//   }
// };

// user.greet(); // "Salom, Ali"

// function show() {
//   console.log(this);
// }

// show();
// Browser → window
// Node.js (strict mode) → undefined

// function Person(name) {
//   this.name = name;
//   this.sayHi = function() {
//     console.log("Hi, " + this.name);
//   }
// }

// const p1 = new Person("Ali");
// p1.sayHi(); // Hi, Ali

// class Person {
//   constructor(name) {
//     this.name = name;
//   }
//   greet() {
//     console.log("Salom, " + this.name);
//   }
// }

// const p2 = new Person("Vali");
// p2.greet(); // Salom, Vali

// const p = document.getElementById('para');
// console.log(p);
// p.textContent = "Salom";

// const div = document.getElementById("para");
// console.log(div);             // <div id="myDiv">Salom</div>
// console.log(div.textContent); // Salom

// div.textContent = "Hello JS"; // element ichidagi matnni o'zgartirish

// const div = document.getElementById("test");
// console.log(div); // Hello
// div.textContent = "Salom JS";

// const p = document.getElementById("salom");
// const btn = document.getElementById("btn");
// btn.addEventListener("click", function () {
//   p.textContent = "Salom JS";
// });

// const p = document.getElementById("salom");
// const btn = document.getElementById("btn");

// btn.addEventListener("mouseover",function(){
//     p.textContent = "ASSalom Js"
// })

// btn.addEventListener("dblclick",function(){
//     p.textContent = "Valeykum salom"
// })

// 1

// let arr = [1,2,3,4,5];

// let newArr = arr.map(nums => nums  * 2);
// console.log(newArr);

// 2

// let arr = ["a","e","p"];
// let toUpper = arr.map(char => char.toUpperCase());
// console.log(toUpper);

// 3

// let arr = [1,2,3,-4,5];
// let filtered = arr.filter(mus => mus > 0);
// console.log(filtered);

// 4

// let arr = ["Salom","Hello","America"];

// let uzunligi = arr.filter(len => len.length > 5);
// console.log(uzunligi);

// 5

// let arr = [1,2,3,4,5];

// let total = arr.reduce((accum,value)=>{
// return accum += value
// },0)

// console.log(total);

// 6

// let arr = [1,2,3,4,5];

// let bigNum = arr.reduce((acc,val)=>{

// },0)

// function tubSonmi(a) {
//   if (a <= 1) {
//     return false;
//   }
//   for (let i = 2; i <= a / 2; i++) {
//     if (a % i == 0) {
//       return false;
//     } else {
//       return true;
//     }
//   }
// }
// console.log(tubSonmi(121));
// console.log(tubSonmi(77));
// console.log(tubSonmi(1));

// const numbers = [10, 20, 30, 40, 50];
// const result = numbers.reduce((accum, value) => {
//   return (accum += value);
// });
// console.log(result); // 150

// 2

// const numbers = [2, 3, 4];
// const result = numbers.reduce((acc,val)=>{
//    const result = acc * val
//    return result
// },)

// console.log(result); // 24 (2 * 3 * 4)

// 3

// const numbers = [5, 12, 8, 20, 3, 15];
// const result = numbers.reduce((acc, val) => {
//   if (val > acc) {
//     return val;
//   }else {
//     return acc
//   }
// }, 0);

// console.log(result);

// 4

// const numbers = [50, 10, 80, 30, 60, 20];
// const result = numbers.sort((a,b)=>{
//     return a-b
// })

// console.log(result);

// 5

// const friends = ["Vali", "Hasan", "Ali", "Olim"];

// const result = friends.includes("Vali");
// const result2 = friends.filter(name => name.includes("a"))
// console.log(result2);

// console.log(result);

// 6

// const numbers = [45, 72, 150, 200, 90];

// const bigNum = numbers.find((a) => {
//   return a > 100;
// });
// console.log(bigNum);

// 7

// const cart = ["Non", "Sut"];

// cart.push("Olma");
// console.log(cart);

// 8

// const messages = ["Salom", "Qalaysan", "Yaxshiman"];

// messages.pop();
// console.log(messages);

// 9

// const queue = ["Mijoz1", "Mijoz2"];

// queue.unshift("Vip")
// queue.shift()
// console.log(queue);

// 10

// const numbers = [1, 2, 3, 4, 5, 6];

// const result = numbers.filter((num)=>{
//     return num % 2 === 0;
// })
// console.log(result);

// 11

// const prices = [100, 200, 300];

// const newArr = prices.map((num)=>{
//    return Math.floor(num * 1.1)
// });
// console.log(newArr);

// const users = [
//   { name: "Ali", age: 17 },
//   { name: "Vali", age: 18 },
//   { name: "Olim", age: 20 },
// ];

// const numbers = [10, 20, 30, 40, 50];
// // kodingizni yozing

// console.log(result); // 150

// const numbers = [2, 3, 4];
// const result = numbers.reduce((acc,val)=>{
//   return  acc * val;
// },1)

// console.log(result);

// const numbers = [5, 12, 8, 20, 3, 15];
// const result = numbers.reduce((acc,val)=>{
// return acc > val ? acc : val
// },0)

// console.log(result); // 20

// const numbers = [50, 10, "A", 30, 60, 20];
// const result = numbers.sort((a,b)=>{
//     return a.localeCompare(b)
// })

// console.log(result); // [10, 20, 30, 50, 60, 80]

// const friends = ["Vali", "Hasan", "Ali", "Olim"];

// const result = friends.includes("Ali");
// console.log(result);

// const numbers = [45, 72, 150, 200, 90];
// const result = numbers.find((nun) => nun > 100);
// console.log(result);

// const cart = ["Non", "Sut"];
// const messages = ["Salom", "Qalaysan", "Yaxshiman"];
// // cart.push("Olma");
// messages.pop()
// console.log(messages);

// const queue = ["Mijoz1", "Mijoz2"];
// queue.shift();
// queue.unshift("Vip");

// console.log(queue);

// const numbers = [1, 2, 3, 4, 5, 6];
// const filtered = numbers.filter((nun) => nun % 2 === 0);
// console.log(filtered);

// const prices = [100, 200, 300];

// const result = prices.map((nun) => Math.floor(nun * 1.1));

// console.log(result);

// const users = [
//   { name: "Ali", age: 17 },
//   { name: "Vali", age: 18 },
//   { name: "Olim", age: 20 },
// ];

// const result = users.find(users => users.age > 18);
// console.log(result);

// const roles = ["user", "editor", "admin"];

// const result = roles.includes("admin");
// console.log(result);

// const users = [
//   { name: "Ali", active: true },
//   { name: "Vali", active: false },
//   { name: "Olim", active: true },
// ];

// const result = users.find(user => user.active === true);
// console.log(result);

// const names = ["ali", "vali", "olim"];

// const result = names.map(nun => nun.toUpperCase());
// console.log(result);

// const stack = [];
// stack.push("A","B","C")
// stack.pop()
// console.log(stack);

// const words = ["salom", "spam", "hello", "fake", "world"];
// const bannedWords = ["spam", "fake"];

// const result = words.filter(word => !bannedWords.includes(word));

// console.log(result);
// ["salom", "hello", "world"]

// const scores = [65, 70, 80, 90];

// const result = scores.map((nam)=>{
//     nam += 5
//     return nam
// })
// result.push("Imtixon tugadi")
// console.log(result);

// let text = "JavaScript dasturlash tili";
// let length = text.length + 1

// console.log(length); // 27

// let text = "Salom Dunyo";

// console.log(text.toUpperCase());
// console.log(text.toLowerCase());

// let text = "JavaScript - eng yaxshi til";
// const result = text.slice(7,15)

// console.log(result); // "ipt - en"

// let text = "Men Python tilini o'rganyapman";
// let result = text.replace("Python","Java")

// console.log(result);

// let text = "   Salom Dunyo   ";
// const result = text.trim(" ")
// console.log(result); // "Salom Dunyo"
// console.log(result.length); // 11

// let text = "JavaScript dasturlash";
// // kodingizni yozing

// console.log(index); // 1

// let text = "JavaScript dasturlash";
// let index = text.indexOf("a")

// console.log(index); // 1
// let text = "Men JavaScript dasturlash tilini o'rganyapman";
// const words = text.split(" ");
// let wordCount = words.length

// console.log(words); // ["Men", "JavaScript", "dasturlash", "tilini", "o'rganyapman"]
// console.log(wordCount); // 5

// let text = "Men Python va JavaScript o'rganyapman";
// let hasJavaScript = text.includes("JavaScript")

// console.log(hasJavaScript); // true

// let number = 7.6;
// let rounded = Math.round(number);
// let floored = Math.floor(number);
// let ceiled = Math.ceil(number);

// console.log(rounded); // 8
// console.log(floored); // 7
// console.log(ceiled); // 8

// let a = 15;
// let b = 45;
// let c = 30;
// let d = 25;
// let max = Math.max(a,b,c,d);
// let min = Math.min(a,b,c,d);

// console.log(max); // 45
// console.log(min); // 15
// let randomNum = Math.random((1,100));
// randomNum *= 100;
// console.log(Math.floor(randomNum));
// const result = Math.pow(2,10)
// console.log(result); // 32

// let number =1221;
// let result = Math.sqrt(number)

// console.log(result); // 8

// let number = -25;
// let result = Math.abs(number)

// console.log(result); // 25

// let radius = 5;
// let area = Math.PI * Math.pow(radius,2)
// console.log(area.toFixed(2)); // taxminan 78.54

// let person = {
//   name: "Ali",
//   age: 25,
//   introduce: function () {
//     return `Mening ismim ${this.name} va yoshim ${this.age} da`
//   },
// };
// console.log(person.introduce());

// let calculator = {
//   num1: 10,
//   num2: 5,
//   sum: function () {
//     return this.num1 + this.num2;
//   },
//   multiply: function () {
//     return this.num1 * this.num2;
//   },
// };

// console.log(calculator.sum()); // 15
// console.log(calculator.multiply()); // 50

// let car1 = {
//   brand: "Toyota",
//   model: "Camry",
//   getInfo: function () {
//     return this.brand + " " + this.model;
//   },
// };

// let car2 = {
//   brand: "BMW",
//   model: "X5",
// };
// let result = car1.getInfo.call(car2);

// console.log(result); // BMW X5

// function greet(greeting, punctuation) {
//   return greeting + ", " + this.name + punctuation;
// }

// let user1 = { name: "Ali" };
// let user2 = { name: "Vali" };

// let result1 = greet.call(user1,"Salom","!");
// let result2 = greet.call(user2,"Assalom",".");

// console.log(result1); // Salom, Ali!
// console.log(result2); // Assalomu alaykum, Vali.

// function introduce(age, city) {
//   return "Men " + this.name + ", yoshim " + age + " da, " + city + "danman";
// }

// let person = { name: "MuhammadAmin" };

// let result = introduce.apply(person, [25, "Tash "]);

// console.log(result);

// function calculateTotal(price, quantity, discount) {
//   return this.storeName + ": " + (price * quantity - discount) + " so'm";
// }

// let shop = { storeName: "Mega Store" };

// let resultCall = calculateTotal.call(shop,5000,2,1500);
// let resultApply = calculateTotal.apply(shop,[50000,3,20000]);
// // kodingizni yozing - apply bilan

// console.log(resultCall); // Mega Store: 9500 so'm
// console.log(resultApply); // Mega Store: 9500 so'm

// let student = {
//   name: "Ali",
//   grade: 5,
// };

// function showInfo() {
//   return this.name + " " + this.grade + "-sinfda o'qiydi";
// }
// let boundFunction = showInfo.bind(student)

// console.log(boundFunction());

// function multiply(a, b) {
//   return this.name + " hisobi: " + a * b;
// }

// let user = { name: "Matematik" };

// let multiplyByFive = multiply.bind(user,5)

// console.log(multiplyByFive(3)); // Matematik hisobi: 15
// console.log(multiplyByFive(10)); // Matematik hisobi: 50

// let counter = {
//   count: 0,
//   increment: function () {
//     this.count++;
//     return this.count;
//   },
// };

// console.log(counter.increment()); // 1
// console.log(counter.increment()); // 2

// let incrementFunc = counter.increment.bind(counter)

// console.log(incrementFunc());

// let product = {
//   name: "Noutbuk",
//   price: 5000000,
//   stock: 10,
// };

// function sellProduct(quantity, discount) {
//   if (this.stock >= quantity) {
//     let total = this.price * quantity - discount;
//     this.stock -= quantity;
//     return (
//       this.name + " sotildi. Jami: " + total + " so'm. Qoldi: " + this.stock
//     );
//   } else {
//     return "Yetarli " + this.name + " yo'q";
//   }
// }
// const result1 = sellProduct.call(product,3,50000)
// const result2 = sellProduct.apply(product,[2,100000])
// const sellBound = sellProduct.bind(product)
// console.log(result1);
// console.log(result2);
// console.log(sellBound(1, 100000));

// let person = {
//   name: "Ali",
//   age: 25,
//   city: "Toshkent",
// };

// const {name,age} = person

// console.log(name); // Ali
// console.log(age); // 25

// let student = {
//   firstName: "Vali",
//   lastName: "Aliyev",
//   grade: 5,
// };
// let {firstName,lastName,grade} = student

// console.log(firstName); // Vali
// console.log(lastName); // Aliyev
// console.log(grade); // 5

// let user = {
//   username: "ali123",
//   email: "ali@mail.com",
// };

// let {username:name,email} = user

// console.log(name); // ali123
// console.log(email); // ali@mail.com

// let product = {
//   name: "Telefon",
//   price: 1000,
// };
// product.stock = 0
// let {name,price,stock} = product

// console.log(name); // Telefon
// console.log(price); // 1000
// console.log(stock); // 0 (default)

// let employee = {
//   name: "Hasan",
//   position: "Developer",
//   address: {
//     city: "Samarqand",
//     street: "Registon",
//   },
// };

// let {
//   address: { city, street },
// } = employee;

// console.log(city);
// console.log(street);

// let company = {
//   name: "IT Corp",
//   ceo: {
//     name: "John",
//     contact: {
//       phone: "998901234567",
//       email: "john@itcorp.com",
//     },
//   },
// };
// let {
//   ceo: {
//     contact: { phone, email },
//   },
// } = company;

// console.log(phone);
// console.log(email);

// let book = {
//   title: "JavaScript",
//   author: "John Doe",
//   year: 2020,
//   pages: 500,
// };

// let {title,writer = "John Doe"} = book

// console.log(title);
// console.log(writer);

// let car = {
//   brand: "Toyota",
//   model: "Camry",
// };
// let {brand,productionYear = "2020 default"} = car

// console.log(brand);
// console.log(productionYear);

// let laptop = {
//   brand: "Dell",
//   model: "XPS 13",
//   ram: 16,
//   storage: 512,
//   price: 1500,
// };

// let {brand,model,ram,storage,price} = laptop

// console.log(brand);
// console.log(model);
// console.log(ram);
// console.log(storage);
// console.log(price);

// let restaurant = {
//   name: "Osh markazi",
//   location: {
//     city: "Toshkent",
//   },
// };

// let {
//   location: { city, street = "Amir Temur (default)" },
// } = restaurant;

// console.log(city);
// console.log(street);

// let point = {
//   x: 10,
//   y: 20,
// };

// let { y, x } = point;

// console.log(x);
// console.log(y);

// let product = {
//   id: 101,
//   name: "Noutbuk",
//   price: 5000,
//   discount: 10,
//   inStock: true,
// };
// let {} = product

// console.log(name); // Noutbuk
// console.log(price); // 5000
// console.log(discount); // 10

// let talaba = { ism: "Ali", yosh: 20 };
// talaba.yosh = 21;

// console.log(talaba);

// let kitob = {nom: "Sariq devni minib", muallif: "Xudoyberdi To'xtaboyev"};

// kitob.yil = 2026;
// console.log(kitob);

// let telefon = {brend: "Samsung", model: "Galaxy", rang: "qora", narx: 3000000};
// delete telefon.brend;

// console.log(telefon);

// let person = {
//     name:"Muhammad",
//     job:{
//         position:"IT guy",

//     }
// }

// let mashina = { brend: "Toyota", model: "Camry", yil: 2020 };

// for (let value in mashina) {
//   console.log(value, mashina[value]);
// }

// let meva = { nom: "olma", rang: "qizil", narx: 15000 };
// let mevalar = Object.entries(meva).filter((a)=> a !== "nom,olma")
// console.log(mevalar);

// Object.entries(meva).forEach((a) => {
//   console.log(a);
// });

// let array = ["aziz","bexruz","ozod","jamal"];
// const toUpper = array.map((name)=>{
//   return name.charAt(0).toUpperCase() + name.slice(1)
// })
// console.log(toUpper);

// const btn = document.getElementById("btn");
// const title = document.getElementById("welcome");

// btn.addEventListener;

// let btn = document.querySelector("#btn");
// let text = document.querySelector("#text");

// btn.addEventListener("click",()=>{
//     text.textContent = "Hello Dom"
// })

// let btn = document.querySelector("#colorBtn")
// let box = document.querySelector("#box");

// btn.addEventListener("click",()=>{
//     box.style.backgroundColor = "red"
// })

// let nameInput = document.querySelector("#nameInput");
// let btn = document.querySelector("#showBtn");
// let para = document.querySelector("#result");

// // Enter bosilganda matn chiqadi
// nameInput.addEventListener("keydown", (e) => {
//   if (e.key === "Enter") {
//     para.textContent = nameInput.value;
//   }
// });

// // Tugma bosilganda matn tozalansin
// btn.addEventListener("click", () => {
//   para.textContent = "";
//   nameInput.value = ""; // inputni ham tozalash uchun
// });

// const newMap = new Map();
// newMap.set('first','second');
// newMap.set('third','fourth');
// newMap.set('5',6)
// newMap.delete(6)
// console.log(newMap);

// function introduce(greeting,hobby){
//   console.log(greeting + ", my name is " + this.firstname +" "+ this.lastname + " i like " + hobby);
// }

// const person = {
//   firstname:"Madamin",
//   lastname:"Berdiyev"
// }

// introduce.apply(person,["Salom","Footbal"])

// const grandpa = document.querySelector("#grandpa");
// const parent = document.querySelector("#parent");
// const element = document.querySelector("#element");

// grandpa.addEventListener("click",()=>{
//     alert("Granpda clicked")
// });
// parent.onclick = () => {
// alert("Parent clicked")
// }
// element.onclick = () =>{
//     alert("Element")
// }

// const el = document.querySelector("#uch");

// console.log(el.closest("#uch"));

// const input = document.querySelector("#nameInput");
// const output = document.querySelector("#output");

// input.addEventListener("input", (e) => {
//   output.textContent = "Input event: " + e.target.value;
// });

// input.addEventListener("change", (e) => {
//   console.log("Change event: " + e.target.value);
// });

// for (let index = 0; index < 9999999; index++) {
//   console.log(index);
// }
// const person = {
//   name: "Madamin",
//   introduce() {
// return `My name is ${this.name}`;
//   },
// };
// // console.log(person);
// console.log(person.toString());

//Construction Functions
// const Car = function (brand, color) {};

//ES6 Classes
// class Car1 {
//   constructor(brand, color) {
//     this.brand = brand;
//     this.color = color;
//   }
// }
//Object.create()
// const CarProto = {
//   init(brand, color) {
//     console.log(this);

//     this.brand = brand;
//     this.color = color;
//   },
// };
// const bmw = Object.create(CarProto)
// bmw.init('bmw','black')

// function Car(brand, color) {
//   this.brand = brand;
//   this.color = color;

//   this.startEngine = function () {
//     console.log("Start the engine...");
//   };
// }
// const bmw = new Car("bmw", "black");
// const nexia = new Car("Nexia", "gray");

// console.log(bmw, "\n", nexia);

// const date = new Date();

// const date2 = new Date().setMinutes(48);
// console.log(date2);

// console.log(date.toLocaleTimeString());

// const set = new Set([1, 2, 3, 4, 3,7, 2, 1]);
// if(set.has(7)){
//     set.delete(7)
// }else{
//     set.add(77)
// }
// console.log(set);

// set.forEach((value) => {
//   console.log(set.has(2));

//   console.log(value);
// });

// const request = new XMLHttpRequest();
// request.open("GET", "https://reqres.in/api/users");
// request.send();

// request.addEventListener("load", function () {
//   const [data] = JSON.parse(this.responseText);
//   console.log(data);
// });

// const request = new XMLHttpRequest();
// request.open("GET", "https://reqres.in/api/users");
// request.send();

// request.addEventListener("load", function () {
//   const response = JSON.parse(this.responseText);
//   console.log(response.data); // userlar array
// });

// fetch("https://reqres.in/api/users")
//   .then(res => res.json())
//   .then(response => {
//     console.log(response.data);
//   });

// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => console.log(data));

// const arr = [1, 2, 3, 4, 5];
// const arr2 = [2, 3];

// const result = arr.filter((n) => {
//   n.includes(!arr2);
//   console.log(n);
// });

// const arr = [1, 2, 3, 4, 5];
// const arr2 = [2, 3];

// const result = arr.filter(n => !arr2.includes(n));

// console.log(result); // [1, 4, 5]

// let promise = new Promise(function (resolve, reject) {
//   if (success) {
//     resolve();
//   } else {
//     reject();
//   }
// });

// function delay(ms) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve();
//     }, ms);
//   });
// }
// function showMessage(){
//   delay(2000).then(()=>{
//     console.log("Hello After 2 seconds");

//   })
// }

// showMessage()

// let day = "Dushanba";

// new Promise(function(resolve ,reject){
// setTimeout(()=> resolve(1),1000)
// }).then(function(result){
//   alert(result);
//   return result * 2
// })

// function resolveAfter() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Resolved");
//     }, 2000);
//   });
// }

// async function asyncCall() {
//   console.log("calling");
//   const result = await resolveAfter();
//   console.log(result);
// }
// asyncCall();
// function resolveAfter() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Resolved");
//     }, 2000);
//   });
// }

// async function asyncCall() {
//   console.log("calling");
//   try {
//     const result = await resolveAfter();
//     console.log(result);
//   } catch (e) {
//     console.log(e);
//   }
// }
// let arr = [1,2,3,2,1,3];
// let numbers = new Set(arr)
// numbers.clear()
// console.log(numbers);
// class Person{
//     firstname = "Olim";
//     lastname = "bek";
//     age = 25;
//     constructor(firstname,lastname,age){
//         this.age = age;
//         this.lastname = lastname;
//         this.firstname = firstname;
//     }
// }

// const person = new Person("Baxodir","Komiljonov",22);
// const person2 = new Person("Baxa","Komilov",23);

// console.log(person);
// console.log(person2);

// class User {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   sayHello() {
//     console.log("Salom, mening ismim " + this.name);
//   }
// }

// const user1 = new User("Ali", 20);

// user1.sayHello();

// class User {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     sayHello(){
//         console.log("Salom mening ismim " + this.name);

//     }
// }

// const user1 = new User("Muhammad",25)
// const user2 = new User("Shavkat",19)
// user2.sayHello()
// user1.sayHello()

// class Person {
//   static gov_id = "934g7obvf9";
//   country = "Uzb";
//   constructor(firstname, lastname, age, address) {
//     this.firstname = firstname;
//     this.lastname = lastname;
//     this.age = age;
//     this.address = address
//   }
//   getAdress() {
//     console.log(this.address);
//   }
// }

// const person = new Person("Baxrom","Berdiyev",23,"NY")
// console.log(person instanceof Person);

// class Car {
//   #secret_code;
//   constructor(name, engine, fuel, power, brand, year, secret) {
//     this.name = name;
//     this.engine = engine;
//     this.fuel = engine;
//     this.power = power;
//     this.brand = brand;
//     this.year = year;
//     this.#secret_code = secret;
//   }
// }

// const nexia = new Car("Nexia", "1.5", "Gas", "200", "GM", 2022,"#u4mc897");
// console.log(nexia);

// class Person {
//   name;
//   age;
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   introduce() {
//     console.log("Salom , men " + this.name + " " +this.age + " yoshdaman");
//   }
// }
// const user1 = new Person("Ali", 20);

// user1.introduce();

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   introduce() {
//     console.log(`Salom, men ${this.name}, ${this.age} yoshdaman`);
//   }
// }

// const user1 = new Person("Ali", 20);
// user1.introduce();

// class Person {
//   government_Id = "12938701923";
//   constructor(firstname, lastname) {
//     this.firstname = firstname;
//     this.lastname = lastname;
//   }
//   getFullName() {
//     console.log(`${this.firstname} ${this.lastname}`);
//   }
// }

// const person = new Person("Java", "Shakar");
// const person2 = new Person("Python", "Tezkor");
// person.getFullName();
// person2.getFullName();
// console.log(person);

// class Animal {
//   constructor() {}

// }
// class Dog{
//     constructor(){}
// }

// class Car {
//     constructor(brand,model){
//         this.brand = brand;
//         this.model = model;
//     }
// }

// const car1 = new Car("BMW","M5");
// const car2 = new Car("Tezla","ModelX")

// console.log(car1,car2);

// class User {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
// }

// const user = new User("Ali",25);

// class User{
//     constructor(name){
//         this.name = name;
//     }
//     sayHello(){
//         console.log("Hello " + this.name);

//     }
// }

// const user = new User("Ali");
// user.sayHello()

// class Car {
//   constructor(brand) {
//     this.brand = brand;
//   }
//   show(){
//     console.log(this.brand);

//   }
// }

// class Bank{
//     #balance = 0;

//     deposit(amount){
//         this.#balance += amount
//     }
//     getBalance(){
//         return this.#balance;
//     }
// }
// const acc = new Bank()
// acc.deposit(100)
// console.log(acc.getBalance());

// class User {
//   constructor(name) {
//     this.name = name;
//   }
//   get username(){
//     return this.name.toUpperCase()
//   }
// }
// const user = new User("ali");
// console.log(user.username);

// class User {
//     set username(value){
//         this.name = value;
//     }
// }

// const user = new User()
// user.username = "Ali"

// class Animal {
//   speak() {
//     console.log("Animal sound");
//   }
// }

// class Dog extends Animal {
//   bark() {
//     console.log("Woof");
//   }
// }

// const dog = new Dog();
// dog.speak();
// dog.bark();

// class Animal {
//   constructor(name) {
//     this.name = name;
//   }
// }

// class Dog extends Animal {
//   constructor(name, age) {
//     super(name);
//     this.age = age;
//   }
// }

// class MathHelper {
//   static add(a, b) {
//     return a + b;
//   }
// }

// console.log(MathHelper.add(2, 3));

// class Animal {
//   speak() {
//     console.log("Animal sound");
//   }
// }

// class Dog extends Animal {
//   speak() {
//     console.log("Woof");
//   }
// }

// class Cat extends Animal {
//   speak() {
//     console.log("Meow");
//   }
// }

// const animal = new Animal();

// const person = {
//   name: "Madamin",
//   introduce() {
//     console.log(`My name is ${this.name}`);
//   },
// };
// person.introduce();
// console.log(person.toString());

// function Car(brand, color) {
//   this.brand = brand;
//   this.color = color;
// }
// Car.prototype.startEngine = function(){
//     console.log(`Starting ${this.brand} with ${this.color} color`);

// }
// const bmw = new Car('Bmw','black');
// const audi = new Car("Audi",'White')
// bmw.startEngine()
// console.log(bmw instanceof Car);

// const colors = ['red', 'green', 'blue', 'yellow'];
// // colors array'dan birinchi va ikkinchi elementni alohida o'zgaruvchilarga oling
// const red = [colors[0]]
// const green = [colors[1]]
// console.log(red,green);

// const numbers = [1, 2, 3, 4, 5, 6];
// // Faqat 1-chi, 3-chi va 5-chi elementlarni oling (2 va 4 ni o'tkazib yuboring)
// const number = [numbers[0],[3],[5]]
// console.log(number);

// ### 3. Rest Operator bilan
// ```javascript
// const fruits = ['apple', 'banana', 'orange', 'mango', 'grape'];

// const [appl,...rest] = fruits;

// console.log(appl);
// console.log(rest);

// const data = ['John'];
// // Agar ikkinchi element bo'lmasa, default qiymat 'Unknown' bo'lsin
// const data2 = [John,...data = unknown];

// console.log(data2);

// class Student {
//   constructor(name) {
//     this.grades = [];
//     this.name = name;
//   }

//   addGrade(grade) {
//     if (grade >= 0 && grade <= 100) {
//       this.grades.push(grade);
//     } else {
//       console.log("Ball juda past");
//     }
//   }
//   averageGrade() {
//     let average = 0
//     this.grades.forEach((grade) => {
//       average = average.push[grade] / 2;
//     });
//   }
// }
// const student = new Student("Ali");
// student.addGrade(70);
// student.addGrade(90);

// console.log(student.averageGrade());

// class Student {
//   constructor(name) {
//     this.name = name;
//     this.grades = [];
//   }

//   addGrade(grade) {
//     if (grade >= 0 && grade <= 100) {
//       this.grades.push(grade);
//     } else {
//       console.log("Ball noto'g'ri");
//     }
//   }

//   averageGrade() {
//     let sum = 0;

//     this.grades.forEach((grade) => {
//       sum += grade;
//     });

//     return sum / this.grades.length;
//   }
// }

// const student = new Student("Ali");

// student.addGrade(70);
// student.addGrade(90);

// console.log(student.averageGrade());

// const promise = Promise.resolve();
// promise.then((value) => {

// });

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//       reject("Xatolik");
//       resolve("Bajarildi");
//   }, 2000);
// });

// promise.catch((reason) => {
//   console.log(reason);
// });
// promise.then((value) => {
//   console.log(value);
// });

// const promise = new Promise((resolve, reject) => {
// });
// promise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// const loadData = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Malumot yuklandi");
//   }, 2000);
// });

// loadData.then((data) => {
//   console.log(data);
// });
// let age = 17;
// let promise = new Promise((resolve, reject) => {
//   if (age >= 18) {
//     resolve("Kirish mumkin");
//   } else {
//     reject("Yosh yetarli emas");
//   }
// });

// promise
//   .then((value) => {
//     console.log(value);
//   })
//   .catch((reason) => {
//     console.log(reason);
//   });

// new Promise((resolve) => {
//   resolve(5);
// })
//   .then((num) => {
//     return num * 2;
//   })
//   .then((num) => {
//     return num * 3;
//   })
//   .then((num) => {
//     return num * 4;
//   })
//   .then((num) => {
//     console.log(num);
//   });

// class Car {
//   constructor(brand, color, speed) {
//     this.brand = brand;
//     this.color = color;
//     this._speed = speed;
//   }
//   get info() {
//     return `${this.brand} with ${this.color} color`;
//   }

//   get speed() {
//     return this._speed;
//   }

//   set speed(speed) {
//     this._speed = speed > 0 ? speed : 0;
//   }
// }

// const bmw = new Car("Bmw","Black",250)
// bmw.speed = -250;
// console.log(bmw);

// class Person {
//   constructor(lastname, firstname, age) {
//     this.lastname = lastname;
//     this.firstname = firstname;
//     this.age = age;
//   }
// }
// class Student extends Person {
//   constructor(lastname,firstname,age,name) {
//     super(lastname,firstname,age);
//     this.name = name;
//   }
// }
// const person = new Person("Bali","Vali",25)
// console.log(student);

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("Done1");
//   }, 1000);
// });
// const promise2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Done2");
//   }, 2000);
// });
// const promise3 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Done3");
//   }, 3000);
// });
// const promise4 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Done4");
//   }, 4000);
// });

// const promises = Promise.allSettled([promise, promise2, promise3, promise4]);
// promises
//   .then((value) => console.log(value))
//   .catch((reason) => console.log(reason));

// console.log(String == " ");

// let promise = new Promise((resolve, reject) => {
//   let succes = true;

//   if (succes) {
//     resolve("Successfully done");
//   } else {
//     reject("Something went wrong");
//   }
// });
// promise
//   .then(function (result) {
//     console.log(result);
//   })
//   .catch(function (reason) {
//     console.log(reason);
//   });

// let p = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         resolve("Done after 3 seconds")
//     }, 3000);
// });

// p.then(function(res){
//     console.log(res);

// });

// let age = 17;

// let p = new Promise(function(resolve,reject){
//     if(age >= 18){
//         resolve("Katta")
//     }else{
//         reject("Kichkina")

//     }
// })
// p.then(reason => console.log(reason))
// .catch(reason => console.log(reason))

// new Promise(function (resolve) {
//   resolve(5);
// })
//   .then(function (num) {
//     return num * 2;
//   })
//   .then(function (num) {
//     return num + 5;
//   })
//   .then(function (num) {
//     console.log(num);
//   });
// let p = Promise.resolve(10);
// let p2 = Promise.resolve(20);
// let p3 = Promise.resolve(30);

// Promise.all([p, p2, p3]).then((result) => {
//   console.log(result);
// });

// async function namea() {
//   console.log(params)

//   await
// }
// namea(2);
// console.log("3");

// let pr = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("ok");
//   }, 1000);
// });
// async function as(params) {
//   await pr;
//   console.log(params);
// }
// as(1);

// console.log("Tugadi");

// const promise1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(1);
//   }, 1000);
// });
// const promise2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(2);
//   }, 2000);
// });
// const promise3 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(3);
//   }, 3000);
// });

// async function getPromise() {
//   const res1 = await promise1;
//   const res2 = await promise2;
//   const res3 = await promise3;
//   console.log(res1);
//   console.log(res2);
//   console.log(res3);

// }
// getPromise()

// const promise = new Promise((reoslve, reject) => {
//   setTimeout(() => {
//     reoslve("Ok");
//   }, 2000);
// });

// async function getData() {
//   try {
//     const result = await promise;
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }
// getData();
// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("OK");
//   }, 1000);
// });
// const someFunc = ()=>{
//     return Promise.resolve("Ok")
// }
// const getuser = async () => {
//   try {
//     const res = await someFunc();
//     console.log(res);
//   } catch (error) {
//     console.log(error);
//   }
// };
// getuser();

// const user = () =>{
//     console.log(1);

// }
// user()

// function delay(ms) {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout((resolve, ms) => {}, ms);
//   });
// }

// async function test() {
//   console.log("Boshlandi....");
//   await delay(1000);
//   console.log("1 soniyadan keyin o'tdi");
// }
// test();

// function delay(ms) {
//   return new Promise((resolve) => {
//     setTimeout(resolve, ms);
//   });
// }
// async function test() {
//   console.log("Boshlandi...");
//   await delay(2000);
//   console.log("Starts after 2 seconds");
// }
// test();

// function hello(){
//     new Promise((resolve)=>{
//         setTimeout(() => {
//             resolve("Salom")
//         }, 2000);
//     })
// }
// function test(){
//     await hello()
// }

// console.log(1);

// setTimeout(() => {
//     console.log(2);

// }, 1000);
// console.log(3);
// let p = new Promise((resolve, reject) => {
//   reject("Reject ishladi");
//   resolve("Resolve ishladi");
// });
// p.then((value) => {
//   console.log(value);
// }).catch((reason) => {
//   console.log(reason);
// });

// let p = new Promise((resolve)=>{
// setTimeout(() => {
//     resolve("Salom")
// }, 2000);
// })
// p.then((value)=>{
//     console.log(value);

// })

// Promise.resolve(5)
// .then((num)=>{
//     return num * 2
// })
// .then((num)=>{
//     return num * 3
// })
// .then((num)=>{
//     console.log(num);

// })

// const test1 = async function test(){

// }
// console.log(typeof test1);

// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(() => {
//             reject("data keldi")
//         }, 2000);
//     })
// }

// async function run(){
// try {
//     let data = await getData()
//     console.log(data);

// } catch (error) {
//  console.log(error);

// }

// }
// run()

// const p1 = Promise.resolve(1);
// const p2 = Promise.resolve(2);
// const p3 = Promise.resolve(3);

// const promises = Promise.race([p1,p2,p3])
// promises.then((res)=>{
//     console.log(res);

// })

// async function test(){
//     return 5;
// }
// test().then(console.log);

// function salom(name){
// console.log(`My name is ${name} `);

// }
// ["Vaki","Saka"].forEach(salom)

// Promise.resolve(5).then(console.log);
// Promise.resolve(4).then((value)=>{
//     console.log(value);

// })

// async function test(){
//     return 5;
// }
// test().then(console.log);

// function threeNum(array, targetSum) {
//   let result = [];
//   for (let i = 0; i < array.length; i++) {
//     for (let j = i + 1; j < array.length; j++) {
//       for (let k = j + 1; k < array.length; k++) {
//         if (array[i] + array[k] + array[j] === targetSum) {
//           result.push([array[i] + array[j] + array[k]]);
//           return result;
//         }
//       }
//     }
//   }
// }
// console.log(threeNum([1, 3, -4, 5, 2, -7, 6, 8, -14], 0));

// function threeNum(array, targetSum) {
//   array.sort((a, b) => a - b); // array sort qilindi

//   for (let i = 0; i < array.length - 1; i++) {
//     let left = i + 1;
//     let right = array.length - 1;

//     while (left < right) {
//       let sum = array[i] + array[left] + array[right];

//       if (sum === targetSum) {
//         return [array[i], array[left], array[right]]; //topildi
//       } else if (sum < targetSum) {
//         left++;
//       } else {
//         right--;
//       }
//     }
//   }
//   return null;
// }
// console.log(threeNum([1, 3, -4, 5, 2, -7, 6, 8, -14], 0));

// function threeNum(array, targetSum) {
//   array.sort((a, b) => a - b); // arrayni sort qilamiz

//   for (let i = 0; i < array.length - 2; i++) {
//     let left = i + 1; // left i dan keyingi element
//     let right = array.length - 1; // right oxirgi element

//     while (left < right) {
//       let sum = array[i] + array[left] + array[right];

//       if (sum === targetSum) {
//         return [array[i], array[left], array[right]]; // topdik
//       } else if (sum < targetSum) {
//         left++; // yig‘indini oshiramiz
//       } else {
//         right--; // yig‘indini kamaytiramiz
//       }
//     }
//   }

//   return null; // topilmadi
// }

// console.log(threeNum([1, 3, -4, 5, 2, -7, 6, 8, -14], 0));

// function threeNumberSum(array, targetSum) {
//   let result = [];

//   for (let i = 0; i < array.length - 2; i++) {
//     for (let j = i + 1; j < array.length - 1; j++) {
//       for (let k = j + 1; k < array.length; k++) {
//         if (array[i] + array[j] + array[k] === targetSum) {
//           result.push([array[i], +array[j], +array[k]]);
//         }
//       }
//     }
//   }

//   return result;
// }

// console.log(threeNumberSum([1, 2, -3, 4, 5, -9, 6, 7, -13], 0));

// function threeNumberSum(array, targetSum) {
//   let result = [];

//   for (let i = 0; i < array.length - 2; i++) {
//     for (let j = i + 1; j < array.length - 1; j++) {
//       for (let k = j + 1; k < array.length; k++) {
//         if (array[i] + array[j] + array[k] === targetSum) {
//           result.push([array[i], array[j], array[k]]);
//         }
//       }
//     }
//   }

//   return result; // barcha topilgan kombinatsiyalarni qaytaradi
// }

// console.log(threeNumberSum([1, 2, -3, 4, 5, -9, 6, 7, -13], 0));

// function getArray(array, target) {
//   let result = [];
//   for (let i = 0; i < array.length - 3; i++) {
//     for (let k = i + 1; k < array.length - 2; k++) {
//       for (let j = k + 1; j < array.length - 1; j++) {
//         for (let s = j + 1; s < array.length; s++) {
//           if (target === array[i] + array[k] + array[j] + array[s]) {
//             result.push([array[i], array[k], array[j], array[s]]);
//           }
//         }
//       }
//     }
//   }
//   return result;
// }
// console.log(getArray([7, 6, 4, -1, 1, 2], 16));

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Done in 3 seconds");
//   }, 3000);
// });

// const getUser = async () => {
//   try {
//     const res = await promise.then((value) => {console.log(value);
//     });
//     // console.log(res);
//   } catch (error) {
//     console.log(error);

//   }
// };
// getUser()

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Done");
//   }, 2000);
// });

// const someFunc = () => {
//   return Promise.resolve("Done");
// };

// const getUser = async () => {
//   try {
//     const res = await someFunc();
//     console.log(res);

//   } catch (error) {
//     console.log(error);
//   }
// };
// getUser();

// async function sekin() {
//   const a = await kechikish(3000);
//   const b = await kechikish(4000);
// }
// async function tez(){
//     const [a,b] = await Promise.all([
//         kechikish(3000),
//         kechikish(4000)
//     ])
// }
// tez()

// async function test() {
//   let promise = new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Tayyor");
//     }, 2000);
//   });
//   let result = await promise ;
//   console.log(result);
// }
// test()

// console.log({} + {});

// let ism = "madamin";
// let result = ism.replace("m","M")
// // let upper = ism.slice(0,1).toUpperCase() + ism.slice(1);
// console.log(result);

// const func = () =>{
//     for(let i = 1 ; i < 100; i++){
//         console.log(i);

//     }
// }
// function hello(f){
//     console.log("Sanoq tugadi");

// }
// hello(func())

// function user(age) {
//   console.log(this.name + " " + age + " yoshda");
// }

// const object = {
//   name: " Dilorom",
// };
// // user.call(object, 25);
// user.apply(object,[18])

// function user(age){
//     console.log(`${this.name} ${age}`);

// }
// const person = {
//     name: "Madaminjon"
// }
// // user.call(person, 22)

// function user(age){
//     console.log(`${this.name} ${age}`);

// }
// const person={
//     name: "Dilorom",
//     age:25
// }
// const user1 = user.bind(person, 15)
// user1()
// // user.apply(person,[18])
// // console.log(user1);

// class Person {
//   constructor(age, name) {
//     this.age = age;
//     this.name = name;
//   }
//   greet() {
//     console.log(`Men ${this.name} man ${this.age} yoshda man qarib qoldim`);
//   }
// }
// const user = new Person(25, "Dilorm");

// const user2 = {
//   name: "Dilorom",
//   greet() {
//     console.log(this.name);
//   },
// };
// user2.greet()

// const promise = new Promise((resolve, reject) => {
//   resolve("ishladi");
// });
// const promise2 = new Promise((resolve, reject) => {
//   resolve("ishladi");
// });
// const promise3 = new Promise((resolve, reject) => {
//   reject("ishlamadi");
// });
// const all = Promise.race([promise, promise2, promise3]);
// all.then((value) => console.log(value));

// const user = () =>{
//     return new Promise(resolve,reject) =>{
//         resolve("Ishladim")
//     })
// }
// async function name(params) {
//     let wait = await user
// }

// const user = { name, age: 25 };
// const {name = "Vali"} = user
// console.log(user);

// const  {name: Vali} = user
// console.log(name);
// const name = user.name;
// const age = user.age;
// console.log(name,age);
// const {name,age} = user;
// console.log(name);

// const arr = [10, 20, 30];
// let newArr = [...arr]
// const [,b] = arr
// // let [a,...n] = arr;
// console.log(b);

// let a = [1,2];
// let b = [3,4];
// let c = [...a,...b]
// console.log(c);

// const user = {name:"Ali"};
// user.age = 25;
// console.log(user);

// const newUser = {...user,age:25};
// console.log(newUser);

// const [a,...b] = [1,2,3,4,5];
// console.log(b);

// let name = "Ali";
// // console.log("Salom " + name);
// console.log(`Salom ${name}`);

// let text = `Hello
// world
// guys`;
// console.log(text);

// const user = {
//   name: "Ali",
//   age: 25,
//   address: "Tashkent"
// };

// const {name,age,address} = user;
// console.log(address);

// function printUser({name,age}){
//     console.log(`Ism: ${name}, Yosh: ${age}`);

// }
// printUser(user)

// let arr = [1,2,3,4]
// let [a,...b] = arr
// console.log(b);

// let arr2 = [5,6,7,8]
// let total = [...arr,...arr2]
// console.log(total);

// let [a,,b,c] = arr
// console.log(a,b,c);

// function greet(name){
//     console.log(`Salom mening ismim ${name}`);
// }
// greet("Ali")

// const user = {
//     name:"Ali",
//     age:25
// }
// function greet({name,age}){
// console.log(`Ism:${name} Yosh:${age}`);

// }
// greet(user)

// const user = { name: "Ali" };
// const updatedUser = { ...user, age: 99 };
// console.log(updatedUser);

// const user = {
//   name: "Ali",
//   age: 25,
//   city: "Fargona",
// };

// function greet({ name, age, city }) {
//   console.log(`Ism:${name} Yosh:${age} Shaxar:${city}`);
// }
// greet(user);

// const numbers = [10,20,30,40];
// let [,b] = numbers.reverse();
// console.log(b);

// let [bir,ikki,...rest] = numbers;
// console.log(bir,ikki,rest);

// const [first,...rest] = numbers
// console.log(rest);

// import {add,sub} from "./math.js"
// import { greet } from "./math.js"
// greet("Vali")
// // console.log(add(2,3));

// import add,{multiply} from "./math.js"
// console.log(add(2,3));
// console.log(multiply(2,3));
// import {multiply} from "./math.js"
// console.log(multiply(2,3));
// const prmise = Promise.resolve("Ok");
// prmise.then(valu => console.log(valu); return "Java").then(value => console.log(value));

// const promise = Promise.resolve("Done");
// const reject = Promise.reject("Reject");
// // const p = new Promise(promise);

// promise.then((value)=>{
// console.log(value);

// })

// const promise = new Promise((resolve, reject) => {
// //   reject("Error");
//   resolve("OK");
// })
//   .then((value) => {
//     console.log(value);
//     // return "JAva"
//   })
//   .then((err) => {
//     console.log(err);
//   });

// const promise = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve("Done after 3 seconds")
//     }, 3000);
// })

// async function getPromise() {
//     await promise
//     for (let index = 0; index < 10; index++) {
//         console.log(index)

//     }
//     console.log(1);
// }
// getPromise()
// console.log("Done");

// let time = 5;

// let inter = setInterval(() => {
//     console.log(time);
//     time--
//     if (time === 0) {

//         console.log("Done after 5 seconds");

//     }else if(time <= 0){

//         clearInterval(inter)
//     }
// }, 1000);

// const promise1 = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve("1")
//     }, 1000);
// })

// const promise2 = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve(2)
//     }, 2000);
// })

// const promise3 = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve(3)
//     }, 3000);
// })

// async function getP() {
//     const res1 = await promise1;
//     const res2 = await promise2;
//     const res3 = await promise3;
//     console.log(res1);
//     console.log(res2);
//     console.log(res3);

// }

// const promise1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     reject("1");
//   }, 1000);
// });

// async function getData() {
//     try {
//         const result = await promise1
//         console.log(result);

//     } catch (error) {
//         console.log(error);

//     }

// }
// getData()

// async function someG() {
//   try {
//     throw "something";
//     // const p = await promise1
//     // console.log(promise1);
//   } catch (error) {
//     console.log(error);
//   }
// }
// someG();

// import {add,num} from "./math.js"
// console.log(add(5,10));
// console.log(num);

// import {name as Dil} from "./math.js"
// // console.log(add(10,5));
// console.log(Dil);

// import { substract } from "./math.js"
// substract()

// import{substract as greet} from "./math.js"
// greet()

// const getData = (resource) =>{
//     return
// }

// const getData = async () =>{

// }
// const test = getData()
// console.log(test);

// const API = "https://restcountries.com/v3.1/all";
// const getData = async (resourse) => {
//   console.log("Loading...");
//   const request = await fetch(resourse);
//   const data = await request.json();
//   console.log(data);
//   console.log("Done");
// };
// getData(API);
// const API = "https://restcountries.com/v3.1/all?fields=name,population,flags";

// const getData = async (resource) => {
//   try {
//     console.log("Loading...");

//     const request = await fetch(resource);
//     const data = await request.json();

//     console.log(data);
//   } catch (error) {
//     console.log("Error:", error);
//   } finally {
//     console.log("Done");
//   }
// };

// getData(API);

// const obj = {
//   title: "Bahor",
//   desc: "Keldi",
// };
// const jsonObj = JSON.stringify(obj);
// console.log(typeof jsonObj);
// const parse = JSON.parse(jsonObj);
// console.log(parse)
// async function promise() {
//   return new Promise((resolve, reject) => {
//     resolve("OK");
//     reject("NO");
//   });
// }
// try {
//   await promise();
// } catch (error) {
//   console.error(error);
// }
// promise();

// const map = new Map()

// map.set("title","harry potter")
// map.set("title","merlin")
// console.log(map);

// const set = new Set()
// set.add(1)
// set.add(2)
// set.add(1)
// set.add(3)
// console.log(set);
// const map = new Map()
// const array = map.set([1,2,3,4,5])
// // map.set(2)
// array.delete([])
// console.log(array);

// let obj = {
//   name: "Axror",
//   last: "last",
// };
// for (const [bir,ikki] of obj) {
//   console.log(bir,ikki);
// }

// const talabalar = new Map([
//   ["Ali", 90],
//   ["Vali", 75],
//   ["Zulfiya", 88]
// ]);

// // Barcha talabalarni chiqaring
// for (let [bir ,ikki] of talabalar) {
//   console.log(bir,ikki);
// }

// let set = new Map();
// set.set(2,4)
// set.set(1,3)
// console.log(set);

// let promise = new Promise((resolve,reject)=>{
//     reject("Done")
// })
// promise.then(console.log)
// .catch(console.log);
// const API = "https://kun.uz"

// // fetch(API).then(console.log);

// async function promise() {
//     let wait = await fetch(API)
//     console.log(wait);
// }
// promise()

// let text = "javohirbek";
// let nameUp = [];
// for (let i = 0; i < text.length; i++) {
//   if (i % 2 === 0) {
//     nameUp.push(text[i].toUpperCase());
//   } else {
//     nameUp.push(text[i]);
//   }
// }
// console.log(nameUp.join(""));

let text = "javohirbek";
let result = "";

for(let i = 0;i< text.length;i++){
    result += i % 2 === 0? text[i].toUpperCase():text[i]
}
console.log(result);
