//<--map
let numbers=[10,20,30,40,50]
let double=numbers.map((double)=>double*3)
console.log("double:",double)


//<--filter
let num=[2,4,6,8,10]
let results=num.filter((y)=>y<8)
            .map((x)=>x+2)
console.log("results:",results)


//<--find
let num1=[1,3,5,7]
let sum=num1.find((z)=>z<3)
console.log("sum:",sum)

//<--reduce
let num2=[7,7]
let add=num2.reduce((acc,element)=>acc+element)
console.log("add:",add)

// remove the element at index 3 array[100,200,300,400,500]
let arr=[100,200,300,400,500]
arr.splice(3)
console.log("arr:",arr)

let arr1=[10,20,30,40]
arr1.splice(2,1)
console.log("arr1:",arr1)

//remove the occurrences of array[7,14,21,7,28]
let arr3=[7,14,21,7,28]
arr3.splice(0,1)
console.log("arr3:",arr3)

//replace all occurrence of 0 with1 array[0,1,0,1,0]
let arr4=[0,1,0,1,0]
for(let i=0;i<=arr3.length;i++){
    if(arr4[i]===0){
        arr4[i]=1;
    }
}
console.log("arr4:",arr4)



//given the array [5,10,15,20,25]
let arr6=[5,10,15,20,25]
arr6.splice(2,0,12)
console.log("arr6:",arr6)

//remove the second-last value[2,4,6,8,10]
let arr7=[2,4,6,8,10]
arr7.splice(3,1)
console.log("arr7:",arr7)

