// NAV BAR 

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// END NAV BAR

// Smooth Fade Animation

const cards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(80px)";
card.style.transition="1s";

observer.observe(card);

});


//  Contact Form 

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});


// pop up

function showPopup(){
  document.getElementById("popup").style.display = "flex";
}

function closePopup(){
  document.getElementById("popup").style.display = "none";
}


// Outside click close
window.onclick = function(event){
  let popup = document.getElementById("popup");

  if(event.target == popup){
      popup.style.display = "none";
  }
}