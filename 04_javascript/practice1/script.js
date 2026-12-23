// console.log(nm);
// var nm="Mitali";

// console.log(age);
// let age=18;

// var a=1;
// {
//     var a=2;
// }
// console.log(a)
// 

// let a=10;
// {
//     let a=20;
//     console.log("inside:", a);
    
// }
// console.log("outside:", a);


// if(true){
//     var a=1;
//     let b=2;
// }
// console.log(a);
// console.log(b);


// const person ={name:"mitali"};
// person.name ="vaidya"; //allowed 
// person={};//not allowed

// ture+false;

// let isAdmin=true;
// let isLoggedIn=false;
// if(isAdmin||isLoggedIn){
//     console.log("Access granted");
    
// }else{
//     console.log("Access denied");
    
// }


// let temp=35;
// if(!(temp<30)){
//     console.log("Hot");
    
// }else{
//     console.log("pleasent");
    
// }

// let a=0;
// if(a){
//     console.log("Truthy");
    
// }else{
//     console.log(Falsy);
    
// }

// let score=78;
// let grade=score>=90?"A":score>=75?"B":score>=60?"C":"fail";
// console.log(grade);

// let LoggedIn=true;
// let hasToken=false;
// let Access=LoggedIn && hasToken? "Allow":"Deny";
// console.log(Access);

// let a=5;
// a++;
// console.log(a);

// let b=7;
// ++b;
// console.log(b);

// let x=3;
// let y=x++;
// console.log(x,y);

// let p=4;
// let q=++p;
// console.log(p,q);


// let m=10;
// console.log(m--);
// console.log(m);


// let n=5;
// let result=n++ + ++n;
// console.log(result);


// let likes=100;

// function likePost(){
//     return ++likes;
// }
// console.log(likePost());
// console.log(likes);



// let count =5;
// if(count-- ===5){
//     console.log("Matched");
    
// }else{
//     console.log("Not Matched");
    
// }

//early return pattern

// function getVal(val){
//     if(val<25) return "D";
//     else if(val<50) return "C";
//     else if(val<75) return "B";
//     else return "A";
// }
// console.log(getVal(12));


// function getGrade(score){
//     if(score >=90&&score<=100){
//         return "A";
//     }
//     else if(score >=80&&score<=89){
//         return "B";
//     }
//      else if(score >=70&&score<=79){
//         return "C";
//     }
//      else if(score >=60&&score<=69){
//         return "D";
//     }
//      else if(score >=33&&score<=59){
//         return "E";
//     }
//      else if(score >=0&&score<=32){
//         return "Fail";
//     } 
//     else{
//         return "invalid marks"
//     }
// }
// console.log(getGrade(78));

// rock paper scissors logic
// function rps(user,computer){
//     if(user===computer) return "draw";
//     if(user==="rock"&&computer==="scissors") return user;
//     if(user==="paper"&&computer==="rock") return user;
//     if(user==="scissors"&&computer==="paper") return user;
//     return "computer";
// }
// console.log(rps("rock","scissors"));

//switch case
// let x=2;
// switch(x){
//     case 2:
//         console.log("Two");
//         break;
//     case 3:
//         console.log("Three");
//         break;
// }

//loops

//for loop
// for(let i=1;i<=100;i++){
//     console.log(i);
    
// }

//while loop
// start
//while(end){
// code
// change
//}

// let i=1;
// while(i<=31){
//     console.log(i);
//     i++;
// }

//do-while loop
//ismein code ek baar jarur chalega chahe while condition false hi kyun na ho.
// let i=12;
// do{
//     console.log(i);
//     i++
// }while(i<2)

//Q1:-print numbers from 1 to 10 using for loop.
// for(let i=1;i<11;i++){
//     console.log(i);
    
// }

//Q2:- print numbers from 10 to 1 using while loop.
// let i=10;
// while(i>0){
//     console.log(i);
//     i--;
// }

//Q3:- print even numbers from 1 to 20 using for loop.
// for(let i=1;i<21;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

//Q4:- print odd numbers from 1 to 15 using while loop.
// let i=1;
// while(i<16){
//     if(i%2!==0){
//         console.log(i);
//     }
//     i++;
// }

//Q5:- print multiplication table of 5.

// for(let i=1; i<11;i++){
//     console.log(`5 * ${i} = ${5 * i}`);
    
// }

//Q6:- print the sum of all numbers from 1 to 100 using a loop.
// let sum =0;
// for(let i=1;i<101;i++){
//     sum=sum+1
// }
// console.log(sum);

//Q6:- print the of all numbers between 1 to 50 that are divisible by 3.
// for(let i=1;i<51;i++){
//      if(i%3===0){
//         console.log(i);
//      }
//  }

//Q7:- ask the for a number and print whether each number from 1 to that number is even or odd.
// let val=Number(prompt("give a number"));
// for(let i=1; i<=val;i++){
//     if(i%2===0){
//         console.log(`${i} is even number`);
//     }else{
//         console.log(`${i} is odd number`);
//     }
// }

//Q9:- count how many numbers from 1 to 100 are divisible by both 3 and 5.
// for(let i=1;i<101;i++){
//     if(i%3===0&&i%5===0){
//         console.log(i);
//     }
// }

//Q10:- stops at first multiple of 7
//write a loop from 1 to 100 that:
//.that print each number 
//. stops completely when it finds the first number divisible by 7
// for(let i=1;i<101;i++){
//     console.log(i);
//     if(i%7===0){
//         break
//     }
// }

//Q11:- skips the multiples of 3
//write a loop from 1 to 20 that:
//.skips a number divisible by 3
//.prints all other
// for(let i=1;i<21;i++){
//     if(i%3===0){
//         continue;
//     }
//     console.log(i);
// }

//Q12:- print first five odd numbers only 
//.print only five odd numbers
//.then stop the loop
// let count =0;
// for(let i=0;i<101;i++){
//     if(i%2===1){
//         count++;
//         console.log(i);
//     }
//     if(count===5){
//         break;
//     }
// }

//functions

// function dance(v1){
//     console.log(`${v1} naach raha hai`);
// }
// dance("ghoda");
// dance("hiren");
// dance("cheel");

// function add(v1,v2){
//     console.log(v1+v2);
// }
// add(1,2);

//  function add(v1=0,v2=0){
//     console.log(v1+v2);
//  }
//  add(1,2);

// function abcd(...val){
//     console.log(val);
// }
// abcd(1,2,3,4,5,6,7,8);

// function abcd(){
//     return 12;
// }
// let val =abcd();
// console.log(val);

// function abcd(val){
//     val();
// }
// abcd(function(){ //yahan par hum function ko naam nahi de sakte 
//     console.log("hey");
    
// })

// function abcd(val){//yeh wala function higher order function hai

// }
// abcd(function(){

// })

// function abcd(){//yeh wala function higher order function hai
//     return function(){
//         console.log("hey");
        
//     }
//  }
//  abcd()()//yehan pe pehla function abcd ko chalane ke liye hai aur dusre function uske andar ke function ke chalne ke liye hai

// function abcd (){ //closures 
//   let a=12;
//   return function(){
//     console.log(a);
//   }
// }

// function abcd(){
//     let a = 12;
//     function defg(){
//         let b=13;
//         function ghij(){
//         let c=14;
//         }
//     }
// }

// greet();
// function greet(){
//     console.log("hello!");
    
// }

//fat arrow function
// let multiply =(a,b)=>{
//     return a*b;
// }

//use a rest parameter to accept any number of scores and return the total
// function getscore(...scores){
//     let total=0;
//     scores.forEach(function(val){
//         total=total+val;
//     })
//     return total;
// }
// console.log(getscore(10,20,30,40,50,60));

// function checkAge(age){
//     if(age<18) return "Too young";
//     return "Allowed";
// }
// console.log(checkAge(12));

// function f(){
//     return;
// }
// console.log(f());

// function outer(){
//     let count=0;
//     return function(){
//         count++;
//         console.log(count);
//     }
// }
// const counter=outer();
// counter();
// counter();

//convert the  normal function into iife
// (function init(){
//     console.log("initialized");
// })();

//create a bmi calculator
// function bmi(weight,height){
//     return weight/(height*height);
// }
// console.log(bmi(69,5.7).toFixed(2));

// create a reusable discount calculator
// function discountCalculator(discount){
//     return function(price){
//         return price-price*(discount/100)
//     }
// }
// let discounter=discountCalculator(10);
// console.log(discounter(200));

//build a counter using closure
// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     };
// }
// let c=counter();
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());
// let d=counter();
// console.log(d());

//create a pure function to transform a value
// function double(val){
//     return val*2;
// }
// console.log(double(5));

// use iife to isolate variables
// (function (){
//     const password="secret password";
//     console.log(password);
// })();
// console.log(password);
