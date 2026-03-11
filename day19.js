// even or add function
    function checkevenodd(num){
     if(num %2==0){
        console.log(num +"this is even")
     }else{
        console.log(num +"this is odd")
     }
    }
    checkevenodd(30)




    //sum of 1 to n

    function sum (n){
       let sum=0;
       for(let i=1;i<=n;i++){
        sum+=i;
       }
       console.log("sum is:",+sum);
    }
    sum(7)


     //factorial function using for loop
    function factorial (num){
        let fact=1;
        for(let i=1;i<=num;i++){
            fact*=i; 
        }
        return fact;
        }
       console.log (factorial(4))


// sum of 1to n
function sum(num){
   let sum=0;
   for(let i=1;i<=num;i++){
    sum+=i;
   }
   console.log("sum is:",+sum)
}
  sum(11)


  //factorial function using for loop
  function factorial(number){
    let fact=1;
    for(let i=1;i<=number;i++){
        fact*=i;
    }
    return fact;
  }
  console.log(factorial(10))


  //spread and rest operator
  function sum(...numbers){
   let total=0
   console.log(numbers)
   for(let i=0;i<numbers.length;i++){
      total += numbers[i]
   }
   return total
  }
  console.log(sum(3,2,5))

  
  