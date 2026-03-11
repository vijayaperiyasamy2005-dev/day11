re  // array
    let fruits=['apple','orange','banana','watermelon','grapes'];
    console.log(fruits)

    //--length-->
    let array =[1,2,3,4,5,6,7];
    console.log(array.length-1);

  // string array
    let str =['vijaya','saranya','ranjini'];
    console.log(str);
    str[0]='vijaya P'
    console.log(str);

  //  push
  let number =[1,2,3,4,5];
    number.push(7);
    console.log(number);

  // shift
  let arra =[1,2,3,7,6,];
  arra.shift(0);
    console.log(arra);
  
  // change the element value
  let num =[11,33,44,66,77];
  num[2]=55;
  console.log(num);

  //if value exists
  let fruit =["banana","apple"];
   if(fruit.includes('banana')){
     console.log('banana is available');
   }else{
    console.log(fruit.includes('not a banana'));

   }
    
 //sum of numbers
 let add =[10,17,31,43];
 let sum =0
 for(let i=0;i<add.length;i++){
    sum =sum + add[i];
 }
 console.log(sum);

//arr using for loop
let mobile =["iphone","vivo"];
for(let i=1;i<mobile.length;i++){
  console.log(mobile[i]);
}

//for--of
let value=[22,33,44,55];
for(let i=value.length-1;i>=0;i--){
  console.log(value[i]);
}






