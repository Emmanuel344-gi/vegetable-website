const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
  autoplay:{
     delay:5500,
  },
  speed: 1000,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
 const sidebar = document.querySelector(".sidebar")
 const menu = document.querySelector(".menu")



function showsidebar (){
    sidebar.style.visibility ="visible"
    menu.style.display ="none"

}
function hidesidebar (){
    sidebar.style.visibility ="hidden"

}


const header = document.querySelector(".header")
const icon = document.querySelector(".navicon")
const logo = document.querySelector(".logo")


window.addEventListener("scroll", () =>{
if(scrollY >300){
    header.classList.add("change")
    icon.style.display ="none"
    logo.style.color ="white"
    menu.style.visibility ="hidden"

}
} 
)
window.addEventListener("scroll", () =>{
if(scrollY <300){
    header.classList.remove("change")
        icon.style.display ="flex"
        logo.style.color =""
        menu.style.visibility ="visible"
           
}
} 
)

const filterbuttons = document.querySelectorAll(".displaybutton button")
const filtercards = document.querySelectorAll(".displayproduct .cards")

 const filterbtn = (btn) =>{
 document.querySelector(".actived").classList.remove("actived")
btn.target.classList.add("actived")


filtercards.forEach((card)=>{
  card.classList.add('hide')
  if( card.dataset.name===btn.target.dataset.name || btn.target.dataset.name === "All"){
card.classList.remove('hide')
  }
})
 }


filterbuttons.forEach((but)=>{
but.addEventListener("click", filterbtn)
})


const day = document.getElementById("days")
const hours = document.getElementById("hours")
const minutes = document.getElementById("minutes")
const seconds = document.getElementById("seconds")


const time = setInterval(function(){
let today = new Date;
let dy = today.getDay()
let hrs =today.getHours()
let mins = today.getMinutes()
let secs =today.getSeconds()

day.innerText = dy
hours.innerHTML =  hrs
minutes.innerText = mins
seconds.innerHTML = secs
})

// styling for searching
const input = document.getElementById("inputsearch");
const resultbox = document.querySelector(".resultprint");

const availablesearch = [
  "how many fruit are in the world",
  "what is the most eatable fruit ",
  "which fruit reduces excess fat",
  "what are the steps to make fruit juice",
  "what is the most popular fruit",
  " are the mangoes in paris",
  " what is the oldest wine in the world",
  " does wine has large percentages of alcohol",
  " how to make a fresh wine ",
]

input.onkeyup = function (){
let showresult = [];
const inputbox = input.value
if(inputbox.length) {
showresult = availablesearch.filter((keyword)=>{
return keyword.toLowerCase().includes(inputbox.toLowerCase())

})
}
console.log(showresult)
display(showresult);
if(!showresult.length){
  resultbox.innerHTML = '';
}

}

function display(showresult) {
  const content = showresult.map((list)=>{
 return "<li onclick= selectInput(this)>" + list + "</li>"
  })
resultbox.innerHTML = "<ul>" + content.join("") + "</ul>"
}

function selectInput (list){
  input.value = list.innerHTML;
  resultbox.innerHTML ='';
}