function parent(name,callback){
    callback(name)
}
let greet=(username)=>{
    console.log(`welcome ${username}`)
}
parent('manu',greet)

setTimeout(()=>{
    console.log('hello')
},5000)

let id=setInterval(()=>{
    console.log(`run every 1s`)
},1000)

setTimeout(()=>{
    clearInterval(id)
},5000)

let count=10
let countdown=setInterval(()=>{
    console.log(count)
    count--
    if(count<0){
        clearInterval(countdown)
    }
},1000)

async function get(){
    try{
        let res=await fetch('link')
data=await res .json()
}catch(err){
    console.log(err)
}
 }
get()




