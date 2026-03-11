
//day24
let btn=Document.getElementById('btn')
btn.addEventListener('click',()=>{
 alert('button clicked')
})
let btn=Document.getElementById('btn')
    btn.addEventListener('click',(event)=>{
 //alert('button clicked')
   console.log("event:",event)
   event.target.style.style.backgroundcolor="red"
   event.target.style.color='orange'
   event.target.style.innerHTML="clicked"

})

btn.addEventListener('mouseover',(e)=>{
  //e.target.innerHTML='hello'
  e.target.style.color='blue'
})

btn.addEventListener('mouseout',(e)=>{
    //e.target.innerHTML='hello'
    e.target.style.color='red'
})

let search=Document.queryselector("#search")
let value
search.addEventListener('input',(e)=>{
    value=e.target.value
    //console.log('event',e.target.value)
  console.log('value',value)
})

