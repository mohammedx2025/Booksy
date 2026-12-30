var btn=document.querySelector(".add")
var over=document.querySelector(".overlay")
var over1=document.querySelector(".overlay-box")

btn.addEventListener("click",function(){
    over.style.display="block"
    over1.style.display="block"
})

var cancel=document.getElementById("cancel-popup")

cancel.addEventListener("click",function(){
    over.style.display="none"
    over1.style.display="none"
})

var container=document.querySelector(".container")
var input1=document.getElementById("bt-input")
var input2=document.getElementById("ba-input")
var text=document.getElementById("down-input")
var btn1=document.getElementById("add-book")

btn1.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-contain")
    div.innerHTML=`<h2>${input1.value}</h2>
         <h5>${input2.value}</h5>
         <p>${text.value}</p>
         <button onclick="del(event)">DELETE</button>`
    container.append(div)
    over.style.display="none"
    over1.style.display="none"


})
function del(event){
    event.target.parentElement.remove()
}