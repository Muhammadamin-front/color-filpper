// let a = 5,b = 10, c = "5";
// const z = a+a;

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
const getRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generate = () => {
  const minEl = document.getElementById("min");
  const maxEl = document.getElementById("max");

  const placeholderEl = document.querySelector("#placeholder");
  placeholderEl.textContent = getRandomNumber(1, 10);
};
const btnEl = document.getElementById("generate");
btnEl.addEventListener("click", generate);
