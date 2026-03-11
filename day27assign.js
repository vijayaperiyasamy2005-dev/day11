// synchronous vs asynchronous
//synchronous
console.log('Start');
console.log('Middle');
console.log('End');

//asynchronous
console.log('Start');
setTimeout(function(){
  console.log('Middle')
},500);
console.log('End');

//simulate a user login process
console.log("Checking User...");
setTimeout(function(){
    console.log("User Found...")
},2000);
setTimeout(function(){
  console.log("Loading Dashboard...")
},1000);

//settimeout-task
setTimeout(() => {
   console.log("Time's Up!")
}, 5000);
//print 1 to 5
setTimeout(() => {
    console.log(1)
}, 1000);
setTimeout(() => {
    console.log(2)
}, 2000);
setTimeout(() => {
   console.log(3)
}, 3000);
setTimeout(() => {
    console.log(4)
}, 4000);
setTimeout(() => {
    console.log(5)
}, 5000);

//setinterval
let timer=setInterval(function(){

 let now= new Date();
 let time=now.toLocaleTimeString();
  console.log(time);
},);
setTimeout(function(){
    clearInterval(timer);
  console.log("stop");
},1);


let num=10;
let time=setInterval(function(){
  console.log(num);
      num--;
     if(num<0){
        clearInterval(time);
      }
},1000);




