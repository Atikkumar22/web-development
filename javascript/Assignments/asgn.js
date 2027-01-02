// // question 4
// let x=5 , y=10;
// console.log(x==y);

// let c= "atik";
// console.log(c);

// for(i=1 ; i<11 ;i++)
// {
//     console.log(i + "yo");
// }

// let i=1;
// do{
//     console.log(i);
//     i++;
// }
// while(i<10)

//2
// console.log(a);
// var a = 10;
// function a() {}
// console.log(a);

//3
// console.log('A');
// setTimeout(() => console.log('B'), 0);
// Promise.resolve().then(() => console.log('C'));
// console.log('D')

//4
// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 0);
// }

//Aritnmetic operators

// let x = 10;
// let y = 3;
// console.log(x + y); // addition
// console.log(x - y); // subtraction
// console.log(x*y); // multiplication
// console.log(x / y); // division -> quotient
// console.log(x % y); // division > remainder
// console.log(y**3); // exponent

// Assignment Operators

/* let a = 10; //. here. =. just . assignes . value . from. rhs . to. lhs
a +=  7; //. here . + =. is. actually . doing. a . =· a. +. 2
console.log("Value of a.after addition is", a);
a %= 3;
console. log("Value of a after storing remainder is", a);
a *= 5;
console.log("value after multiplication is", a);
a -= 3;
console.log("Value after subtraction is", a);
a = 2;
console.log("Value after division is", a);
a **= 2;
console.log("Value after exponent is", a); */

// Relational Operators
/* 
let x = 10;
let y = 20;
let z = 5;
let a = 10;
console.log("x < z",x < z); // less than
console.log("y > z", y > z); // greater than
console.log("x <= z", x <= z); // less than equal to
console.log("x >= a", x >= a); // greater than equal to
 */
// // Logical Operators
/* 
console.log(true && false);
console.log(false || false);
console.log(true && true);
console.log((5<10) && (6 < 3));
console.log(!(3> 4)); */

// Conditional 

// let isUserPremium = true;
// let isUserVIP = false;

// if(isUserPremium) {
// console.log("Enjoy the premium content on hotstar");

// }else if(isUserVIP){
// console.log("Enjoy the VIP content on hotstar, for more subcribe to premium")}

// else {console.log("Please purchase either VIP or premium subscription to enjoy content on hotstar")} 

// let isUserPrime = false;
// let isUserDiscovery = true;

// if(isUserPrime) {
// if(isUserDiscovery) {
// console.log("Enjoy both prime and discovery content");}

// else {
// console.log("Enjoy prime content")}}

// else {
// console.log("pleasebuy a subscription top enjoy cohtent");}

//odd even
// let a = 34 ;
//  if(a%2 == 0 ){
//     console.log("even")
//  } else{
//     console.log("odd")
//  }

//smallest number
// let x =20, y = 4, z = 6;
// if(x<y && x < z){
//     console.log("x is the smallest number");
// }else if(y<x && y<z){
//     console.log("y is the smallest");
// }else{
//     console.log("z is the smallest");
// }

//triangle formation 
// let a = 40 , b = 12, c = 20;
// if((a+b)>=c && (c<=b || c<=a)){
//     console.log("triangle can be formed")
// }else {
//     console.log("traingle cant be formed")
// }   --quiet a stupid one dimensional and complicated solution created here
 
// let a = 14 , b = 12, c = 20;
// if((a+b)>c && (a+c)>b && (c+b)>a ){
//     console.log("triangle can be formed")
// }else {
//     console.log("traingle cant be formed")
// } 

// let x = 5, y = 75, z = 7;
// if(x === y && y === z){
//     console.log("Equivalent")
// }else if(x==y|| z==y|| x==z){
//     console.log("Isoseles")
// }else{
//     console.log("Scalen") // all the side are different
// }

//loops

// let a = 0 ;
// let i = 1;
// while(i <=10){
//     console.log(a += i);
//     i += 1;
// }

// let j=20;
// while(j>=1){
//     console.log(j);
//     j-=1;
// }

// for(let i=1; i<=25;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// for(let i=2; i<=25; i+=2){
//     console.log(i)
// }


//Funtions

// function isEvenorOdd(num){
//     if(num % 2 == 0){
//         return 'Even';
//     } else{
//         return 'Odd';
//     }
// }
//console.log(isEvenorOdd(5));
// let x=5;
// let y=55;
// let z=82;
// console.log('X is', isEvenorOdd(x))
// console.log('Y is' ,isEvenorOdd(y))
// console.log('Z is' ,isEvenorOdd(z))

// function fun(name){
//     console.log('Hello', name, 'Welcome to js')
// }
// let result = fun('Atik')
// console.log(result)

// function add(x , y){
//     return x+y;
// }
// let a = 10;
// let b = 30;
// let res = add(a, b); // here a and b are arguments
// console.log(res);

// //here we are passing add(9, 1) inside console.log so first of all add(9, 1) will be grocessed so add(9, 1) will return 10 and then once we have the value processed as 10, then console.log will print 10

// console.log(add(9, 1));


// array

// let a = [];
// let b = [3,56,6,334,'ttt','rtetr',44];
// var c = ['name', 'of', 'something'];
// const d = [3.14, 0.25,];

// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d)
// console.log(d[1])
// d[1]=5.5;
// console.log(d[1])

// let str = "atik";
// str[0] = "b";
// console.log(str); // strings are immutable, hence dont update

// let arr = [9,2,1,5,6];
// arr[3] = 1121;
// console.log(arr); // arrays are mutable, hence they get updated

// // for of loop
// for( let val of arr){
//     console.log(val)
// }
// for (const char of str) {
//     console.log(char)
// }


//objects

// let x = {name: "Atik",
//     course: "MCA",
//     year: "26-27",
//     status:'searching'
// }

// access any value using the key
// NOTE: from key u can access values but not vice-a-versa
// console.log(x.name);
// console.log(x["course"]);

//are objects mutable
// x.name = 'Atik Kumar'; //yes
// console.log(x)

// how to add a new property to an already created object
// x.marks = 100; // if marks key is present it will update it, otherwise, it adds
// x["company"] = "Google";
// delete x.status; // deletes the key value pair
// console.log(x)

// let y = {
//     name: 'Nicky',
//     company: 'Mckinsey & Co.',
//     salary: '1cr',
//     team: 'Devlopment',
//     designation: 'Engineer',
//     city: 'Tokyo',
//     age: '27'
// };

// console.log(y)

// let keyOfY = Object.keys(y); // it will return an arrays of keys in y
// console.log(keyOfY);

// let valueOfY = Object.values(y) // it return an array of values in y
// console.log(valueOfY);

// let entriesOfY = Object.entries(y)
// console.log(entriesOfY) // return all the entries in the form array of arrays

//loop over an object
// for( const val of Object.entries(y)){
//     console.log(val)
// }

// for(const val in Object.entries(y)){
//     console.log(val) 
// } // for...in visits the array’s property keys, which are its indexes, so it prints "0" through "6"

//for in helps us actually loop over the keys
// for(const keys in y){
//     console.log(keys)
// }

// for(const keys in y){
//     console.log(keys,y[keys])
// }

//another way
// for (const [key, value] of Object.entries(y)) {
//   console.log(key, value);
// }


// String interpolation

// let name = "Shivam";
// let company = 'palantier';
// let year = 1;

// let str = `${name} works in ${company} for past ${year} years`;

// console.log(str);

// map function
/* map is a higher order function available with arrays
* it takes a function as an argument > f
* it returns an array in which every value is actually populated by calling
* function f with original array element as argument
* 
* Every element of the original array is passed one by one in the argument function f
* whatever is the output for each individual element, we populate that output in
* an array

* map internally iterates/loops over every element of the given original array
* pass that element in the argument function f and then store the returned
* value inside an array.
*/
/*
When to use maps ?
In any situation when we have to do an operation on every element of the arrray
and store the result of each operation
map can be a good option
*/
// function square(el){
//     return el*el;
// }
// function isOddEven(num){
//     if(num % 2 == 0){
//         return 'Even'
//     }else{
//          return 'Odd'
//     }
// }
// const arr = [1,2,3,4,5,6];

// const result = arr.map(isOddEven)
// console.log(result)

// Filter function
/* Filter is also a higher order function
* Filter also loops over the array element
* there is one special thing about filter, i.e. the argument function f which we have to pass inside
* filter should always return a boolean, otherwise output will be converted to a boolean
* Filter loops over every element, passes that element in the argument function and then if the output
* of the this function call is true, then it stores the original element in a new array otherwise
* doesn't add this add element to the array
 */

// function oddOrEven(x) {
// return (x % 2== 0); // returning a boolean
// }
// let arr = [1,2,3,4,5,6,7,8,9];

// const result = arr.filter(oddOrEven);

// console.log(result)

//reduce function
/* reduce is a higher order function available for arrays
* reduce also takes a function f as an argument,
* what reduce does is, it one by one goes to every element of the array,
* say the current element is arr[i]
* reduce will pass this element to the function f, and accumulate the result of further function calls
* with this particular result
*/

// const arr = [1,2,3,4,5,6];
// function sum(prevResult, currValue) {
// console.log(prevResult, currValue);
// return prevResult + currValue;
// }
// const result = arr.reduce(sum);
// console.log(result);

// function addPrices(prevResult, currValue) {
// let newPrice = prevResult.price + currValue.price;
// return {price: newPrice}
// }
// let cart = [{price: 1000000, name: "Iphone"}, {price:500, name: "backcover"}, {price: 300, name: "tempered glass"}] 
// const totalPrice = cart.reduce(addPrices);
// console.log(totalPrice, totalPrice.price);


//Coersion
//Abstract operations{https://262.ecma-international.org/#sec-abstract-operations}
//toprimitive
//in substraction 

// let obj = {};
// console.log(10-obj); 
/*type conversion happening here , obj.valueOf -> object(tells value on obj is object)
*toString -> [object Object] it gives output as a string object object (read ECMA docs)
*now 10-obj will give NaN bcoz by Abstract op obj will be converted in toNumber but since it is 
and object it is pass to toPrimitive where it follows the certain rule and eventually turn to a string default([object Object]).
*number - string is invalid , therefore its outputs NaN  
*/

// let obj2 = {a: 1, b: 5};
// console.log(10-obj2); 
/**
 * it still give NaN even is the onject is non empty bcoz ojbect have
 * to go through the toprimitive where it converted to string with default 
 * value and if want to change the output we have change the value of that
 */

// let obj3 = {a: 1, b: 5, valueOf(){return 100}}; //overriding the value of conversion strin, which is coverted into an number by toNumber  
// console.log(10-obj3);

//addition
// let obj = {};
// console.log(obj); 
// console.log('10'+obj); // string + string(toPrimitive operations) = string
// console.log(10+obj); // converts the number to string and prints it as string 


// variable scope

// console.log(name);
// let name = "Atik"; //block scope  
// var name = "Atik"; // var is fnc or global scoped
// function sun(){
//     console.log(name)
// }
// sun();
// console.log(name)
 
// var teacher = "Sanket"; //global scope
// function fun(){         //global scope
// var teacher = "Pulkit"; //fnc scope
// console.log(teacher);   
// }
// function gun() {        //global scope
// var student = "Atik";//fnc scope
// console.log(student);
// }
// fun();
// gun();
// console.log(teacher);

//auto global scope
// var fruit = "Mango";
// function abc(){
//     var fruit = "Tomato";
//     juice = "orange"; //creates a global variable
//     console.log(fruit);
//     console.log(juice);
// }
// function fnc() {
//     var fruit2 = "apple";
//     console.log(fruit2);
// }
// console.log(juice); //throws error
// abc();
// fnc();
// console.log(fruit);
// console.log(juice); //auto global sccope

//strict mode(to counter auto global)
//hot ot use : "use strict"
// in whole file or in a function

//nested scope
// function rum(){ // GS
//     var x = 55; // FC -rum
//     function dum(){ //FC-rum
//         var y = 33; //FC-dum 
//         console.log(x);
//         console.log(y);
//     }
//     dum();
//     console.log(x);
//     // console.log(y); //error
// }
// rum()


//Higher order function

/**
* map function
* map is a higher order function available with arrays
* it takes a function as an argument > f
* it returns an array in which every value is actually populated by calling
* function f with original array element as argument

* Every element of the original array is passed one by one in the argument function f
* whatever is the output for each individual element, we populate that output in
* an array
* 
* map internallyiterates/loops ovr every element of the given original array
* pass that element in the argument function f and then store the returned
* value inside an array.
*/
// function square(el){
//     return el*el;
// }
// function cube(x){
//     return x*x*x;
// }
// function EvenOdd(a){
//     if(a%2 == 0){
//         return 'Even'
//     }else {return 'Odd'}
// }
// const arr = [1,2,3,4,5];
// const result = arr.map(square) //square fnc is passed as an argument
// const output = arr.map(cube) //we are not calling the fnc
// const natija = arr.map(EvenOdd) //we are just writing the name of the fnc or referencing the fnc
// console.log(result, output, natija)

/* 
*if the function that we are passing in map takes two arguments
* then first argument will be accessign the actual value
* second argument will be accessing index of that value
*/
// const array = [2,5,4,9,6,7,3]
// function print(value, idx){
//     return `Element at index ${idx} is ${value}`
// }
/*
* here map is looping over every element
* and then passing element, index in the function print
*/
// const wow = array.map(print)
// console.log(wow)


//Callback funciton
//a funciton that is passed as an argument in a hof is called as callback fnc

// setTimeout(function exec(){
//     console.log('printing after 4k milisec.')
// },5000)


//Async programming
/**
 * js is sync is nature
 * js is single threaded
 */
// function timeConsumingByLoop() {                // 1.fnc executes
//     console.log("loop starts");                 // 1.loop start print
//     for (let i = 0; i < 10000000000; i++) {     // 1.for loop executes, js waits untill it is over to do processing
//         // some task
//     }                                           //js will be blocked here from further task for completing for loop , bcoz for is a native piece of js code
//     console.log("loop ends");                   // 1. loop ends
// }
// function timeConsumingByRuntimeFeature0() {     // 2.fnc execute
//     console.log("Starting timer");              // 2.stating timer prints 
//     setTimeout(function exec() {                // 2.settimeout is not a native feature it is given by runtime, where it executes to be printed agter 5 sec
//         console.log("Completed the timer0");    // 2. prints third bcoz it will be third in the event queue
//     }, 5000); // 5 sec timer
// }
// function timeConsumingByRuntimeFeature1() {     // 3.fnc executes
//     console.log("Starting timer");              // 3. prints 
//     setTimeout(function exec() {                // 3.settimeout goes to runtime 
//         console.log("Completed the timer1");    
//     }, 0); // 0 s timer                         // 3.executes imedietly and waits in the event queue / prints first since it will be before in the event queue 
// }
// function timeConsumingByRuntimeFeature2() {     // 4.fnc executes
//     console.log("Starting timer");              // 4. prints
//     setTimeout(function exec() {                // 4.settimeout goes to runtime 
//         console.log("Completed the timer2");   
//     }, 200); // 200 ms timer                    // 4.executes imedietly and waits in the event queue / prints second
// }
// console.log("Hi");
// timeConsumingByLoop();
// timeConsumingByRuntimeFeature0();
// timeConsumingByRuntimeFeature1();
// timeConsumingByRuntimeFeature2();
// timeConsumingByLoop();
// console.log("Bye");

//basic js interview ques
// console.log("hello world");  //pehle print hoga
// setTimeout(function time(){
//     console.log('execute me please');  //set time pehle runtime me jayega uske baad event queue me wait karega rest of the non runtime code ka
// },0);
// console.log('end of code'); //prints secondly

// console.log("Hello world");      //prints first
// for (let i = 0; i < 3; i++) {   // loops starts and goes on till i=3 and then end without thinking about settime
//     setTimeout(function exec() {
//         console.log("Timer done"); //will be in event prints third
//     }, 10);
// }
// for (let i = 0; i < 100000000000;i++) { //executes
//     // some task // 10s
// }
// console.log("end");  //print second


//Promises
/**
 * readibility enhancers
 * they can solve the problem of IOC
 * in js , promises are special type of objects that get retured immediately when we call them
 * promises act as a placeholder for the data we hope to get back sometime in the future.
 * in these promise objects we can attach the functionalitu we want to execute once the future tsk is done
 * once the future task is done, promises will automatically exec the attached functionality
 * they are native to js
 * isme teen state property rehti h 
    - pending(kaam chal raha h result ayega)
    - fulfilled(kaam successful) {RESOLVED}
    - rejected(kaam failed ya error) {REJECT}
 */
//syntax: new Promise(function f(resolve,reject){})

// function getRandomInt(max){
//    return Math.floor(Math.random()*max);
// }

// function createPromiseWithTimeout(){
//    return new Promise(function executor(resolve, reject){
//       console.log('Entering the executor callback in the promise constructor');
//       setTimeout(function(){
//          let num = getRandomInt(10);
//          if(num%2 == 0){
//             // if the random number is even we fullfill
//             resolve(num); 
//          }else{
//             //if the random number is odd we reject
//             reject(num);
//          }
//       },10000);
//    });
//    console.log('Exiting the executor callback in the promise constructor');
// }

// console.log('Starting....');
// const p = createPromiseWithTimeout();
// console.log("We are now waiting for the promise to complete");
// console.log("Currently my promise object is like....",p);

// //consumtion of a promise - once a promise is fulfilled or rejected , the corresponding handlers are executed
// p.then(
//    function fulfillHandler(value){ 
//       console.log('Inside fulfill handler with value', value);
//       console.log('Promise after fulfillment is',p);
//    },
//    function rejectionHandler(value){ 
//       console.log("Inside rejection handler with value", value);
//       console.log('Promise after rejection  is',p);
//    }   
// );

//microtask queue and macro/callback queue
// function createPromise() {
//    return new Promise(function exec(resolve, reject) {
//       console.log("Resolving the promise");
//       resolve("Done");
//    });
// }

// setTimeout(function process() {
//    console.log("Timer completed");
// }, 0);

// const p = createPromise();
// p.then(function fulfillHandler1(value) {
//    console.log("we fulfilled1 with a value", value);
// });
// p.then(function fulfillHandler2(value) {
//    console.log("we fulfilled2 with a value", value);
// });
// p.then(function fulfillHandler3(value) {
//    console.log("we fulfilled3 with a value", value);
// });

// for (let i = 0; i < 1000000; i++) { }

// console.log("ending");

//Handling Inversion of control by promises

/**callback inversion of control  */
// function download(url,cb){
//    console.log("started downloading content from", url);
//    setTimeout(() => {
//       console.log("Completed downloading after 5 sec");
//       const content = "abcssd";
//       // cb(content);
//       // cb(content); //calling callback two times her and it will be showed two times , acting in inversion of control // or we might not call this atall and it will still execute 
//    }, 5000);
// }

// download("www.ddsjd.com", function processDownload(data){
//    console.log("Downloaded data is ", data)
// })

/**by promise */
// function download(url, cb) {
//    console.log("started downloading content from", url);
//    return new Promise(function exe(res, rej) {
//       setTimeout(() => {
//          console.log("Completed downloading after 5 sec");
//          const content = "abcssd";
//          res(content);
//          res(content); //only be downloaded once //even if it is not here it will be in pending state 
//       }, 5000);
//    })

// }

// download("www.ddsjd.com")
// .then(function fulfilledHandler(value){
//    console.log('Content downloaded is', value)
// })

/** .then chaining */
// x = Promise.resolve("foo")
//    .then(function p1(string) {
//       return new Promise((resolve, reject) => {
//          setTimeout(() => {
//             string += "bar"; //foobar
//             resolve(string);
//          }, 10000);
//       });
//    })
//   y = x.then(function p2(string) {
//       setTimeout(() => {
//          string += "baz";
//          console.log(string); // foobarbaz
//       }, 1);
//       return string; //foobar
//    })
//    y.then(function p3(string) {
//       console.log(string); // foobar
//    })


// que1. Write a function to download data from a url
// function DataDownload(ser,callback){
//    console.log('Downloading the data from:', ser);
//    setTimeout(() => {
//       console.log("Downloading is completed");
//       const downloaders = "A set of images";
//       callback(downloaders)
//    }, 10000);
// }
//que2. Write a function to save that downloaded data in a file and return the filename
// function saveData(content,callback){
//    console.log('Data saving for the provided is being done:',content)
//    setTimeout(() => {
//       console.log("compeleted saving the data.");
//       const filename = "Data.md"
//       callback(filename);
//    }, 4000);
// }
//que3. Write a function to upload the file written in previous step to a new url
// function uploadData(filename, url, callback){
//    console.log('Uploading', filename ,'in' ,url);
//    setTimeout(() => {
//       console.log('Upload completed')
//       callback('Upload successful')
//    }, 8000);
// }
//que1
// DataDownload("https://example.com/images", function process(data) {
//    console.log("Your downloaded data: ", data);
//    //que2
//    saveData(data, function process(save) {
//       console.log("your saved data is", save);
//       //que3
//       uploadData(save, "https://example.com/images", function process(result) {
//          console.log(result);
//       })
//    });
// });

//Using promise
/* 
function DataDownload(url) {
   console.log('Downloading the data from:',url);
   return new Promise(function(res, rej){
      setTimeout(() => {
      console.log("Downloading is completed");
      const downloaders = "A set of images";
      res(downloaders)
   }, 10000);
});
}

function saveData(content){
   console.log('Data saving for the provided is being done:',content)
   return new Promise(function(res, rej){
   setTimeout(() => {
      console.log("compeleted saving the data.");
      const filename = "Data.md"
      res(filename);
   }, 4000);
});
}

function uploadData(filename, url){
   return new Promise(function(res,rej){
   console.log('Uploading', filename ,'in' ,url);
   setTimeout(() => {
      console.log('Upload completed')
      res('Upload successful')
   }, 8000);
});
}

//.then chaining
DataDownload("servers")                             //DataDownload(...) resolves with downloaded data.
   .then(function fulfillHandler(value) {           //The first handler returns saveData(value)
      console.log('your data downloaded :', value);
      return saveData(value)
      //return passes each step’s result to the next .then() and makes the chain wait for that step to finish.
      /**
       * If saveData or uploadData returns a Promise, returning it is what keeps the chain in order. 
       * Without return, the next .then() runs right away and gets undefined:
       */
//   })
   /*
    * The next .then() waits for saveData’s Promise to settle, 
    * then receives its resolved value.
    *
   .then(function fulfillHandler(value) {         //The second handler returns uploadData(...).
      console.log('Your data is saved :', value);
      return uploadData(value, "www.example.com")
   })
   //the last .then() waits for the upload and receives its resolved value.
   .then(function fulfillHandler(value) {
      console.log('Your data is Uploaded :', value);
   })
*/


//CLosure -theory MDN
/* function abc(){
   let i = 1 ;
   function cc(){
      i +=1 ;
      return i;
   }
   return cc; //not calling just returning
}

let res = abc()     //[Function: cc]
console.log(res()); //2  
console.log(res()); //3
console.log(res()); //4
 */


//iterator - have two property : value & done
/* function outer(array){
   let idx = 0;
   function next(){
      if(idx == array.length){
         return {value: undefined, done: true}
      }
      const nextElement = array[idx];
      idx++ ;
      return {value: nextElement, done:false};
   }
   return {next};
}

let iterator = outer([54,5,6,616,661,4,619,9]);


console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next()); 
*/


//Generator function
/* function* gen(){     //generator function
   console.log('I am inside the generator');
   yield 1;
   yield 2;
   console.log('somewhere in the generatpr');
   yield 3;
   return 10; //return acts as the final yield after it will not execute
   yield 4;
}
let iter = gen();
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next()); */

/* function* gener(){
   console.log('inside genrator')
   const x = 15;
   yield 1;
   console.log('first yield happened');
   const y = x + (yield 30);
   console.log('second yield happened')
   console.log(' after yield value of y :', y)
}

let iter = gener()
console.log(iter.next());
console.log(iter.next());
console.log(iter.next(20));
console.log(iter.next());
console.log(iter.next()); */


//Async - await

//we did not write async in front of function here bcoz, we already created promises
/* function download(url) {
   return new Promise(function exec(resolve, reject) {
      console.log("Starting to download data from", url);
      setTimeout(function down() {
         console.log("Downloading completed");
         const content = "ABCDEF";//.assumedummy .download.content
         resolve(content);
      }, 1000);
})
}
function writeFile(data) {
   return new Promise(function exec(resolve, reject) {
      console.log("Started writing a file with", data);
      setTimeout(function wrtie() {
         console.log("Completed writing the data in a file");
         const filename = "file.txt";
         resolve(filename);
      }, 5000);
})
}
function uploadData(file, url) {
   return new Promise(function exec(resolve, reject) {
      console.log("Started uploading", file, "on", url);
      setTimeout(function up() {
         console.log("upload completed");
         const response = "SUCCESS";
         resolve(response);
      }, 2000);
})
}
//async function always return promise
async function steps() {
   console.log("starting steps");
   const downloadedData = await 10;
   console.log("data downloaded is", downloadedData);
   const fileWritten = await writeFile(downloadedData);
   console.log("fiele written is", fileWritten);
   const uploadResponse = await uploadData(fileWritten, "ww.drive.google.com");
   console.log("Upload response is", uploadResponse);
   return uploadResponse;
}
   
steps();
console.log("outside"); */


//try-catch error handling
function download(url) {
   return new Promise(function exec(resolve, reject) {
      console.log("Starting to download data from", url);
      setTimeout(function down() {
         console.log("Downloading completed");
         const content = "ABCDEF";
         reject(content);
      }, 1000);
   })
}

async function steps() {
   try {
      console.log("starting steps");
      const downloadedData = await download("xyz.com");
      return downloadedData;
   } catch (error) {
      console.log("there was an error", error);
   }
}
steps();