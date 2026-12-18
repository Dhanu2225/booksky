//select popupoverlay and popupbox and popupbutton
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox = document.querySelector(".popup-box")
var popupbutton = document.getElementById("add-book-popup")
popupbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})
// we have to stop the default action for canel button
//select cancel button
var cancelpopup = document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function(event)
{
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})
//select overall container,add-book,book-title-input,book-author-input,book-description

var container = document.querySelector(".container-one")
var addbook = document.getElementById("add-book")
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdescriptioninput = document.getElementById("book-description-input")

addbook.addEventListener("click",function(event)
{
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-card")
    div.innerHTML=`<h3>${booktitleinput.value}</h3>
        <h4>${bookauthorinput.value}</h4>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deletebook(event)">Delete</button>`
        container.append(div)
        booktitleinput.value = "";
        bookauthorinput.value = "";
        bookdescriptioninput.value = "";
        popupoverlay.style.display="none"
        popupbox.style.display="none"
})
function deletebook(event)
{
    event.target.parentElement.remove()
}