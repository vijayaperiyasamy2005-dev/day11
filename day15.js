//"admin" or "user"
let loggedin=true;
let role="admin";

if(loggedin){
    console.log("user is logged ");
}else{
    console.log("please login first");
}if(role==="admin"){
    console.log("welcome to admin");
}else{
    console.log("welcome to normal user");
}


//even or odd number
let number =7;

if(number %2===0){
    console.log("even number");
}else{
    console.log("odd number");
}



// trafic signal
    let light="green";

    if(light==="red"){
        console.log("stop");
    }elseif(light==="green"){
        console.log("go");
    }elseif(light==="yellow"){
        console.log("get ready");
    }else{
        console.log("invalid signal");
    }