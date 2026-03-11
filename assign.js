//duplicate array without set
   function removeDuplicates(arr){
    let result=[];
    for(let i=0;i<arr.length;i++){
        let isDuplicate=false;

        for(let j=0;j<result.length;j++){
            if(arr[i]=== result[j]){
                isDuplicate=true;
                break;
            }
        }
        if(!isDuplicate){
            result.push(arr[i]);
        }

        }
    return result;
    }
    let numbers=[1,2,2,3,4,4,5];
    console.log(removeDuplicates(numbers));    
        

2.//count evennumbers
    function countevennumbers(arr){
    let count=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            count++;
        }
    }
    return count;
}
let arr=[1,3,5,6,8,9];
console.log(countevennumbers([1,3,5,6,8,9]));

