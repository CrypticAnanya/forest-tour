// const nextBtn = document.querySelector('.next-btn');
// const prevBtn = document.querySelector('.prev-btn');
// const slides = document.querySelectorAll('.slide');
// const numberOfSlides = slides.length;
// let slideNumber = 0;

// //slider next btn
// nextBtn.oneclick = () =>{
//     slides.forEach((slide) =>{
//         slide.classList.remove('active');
//     });

//     slideNumber++;

//     if (slideNumber > (numberOfSlides - 1) ){
//         slideNumber = 0;
//     }

//     slides[slideNumber].classList.add('active')
// }

// //slider prev btn
// prevBtn.oneclick = () =>{
//     slides.forEach((slide) =>{
//         slide.classList.remove('active');
//     });

//     slideNumber--;

//     if (slideNumber < 0) {
//         slideNumber = numberOfSlides - 1;
//     }

//     slides[slideNumber].classList.add('active')
// }

function bookingForm()
    {
        window.open("booking-form.html")
    }

// more detail onclick
function moreDetailsIndia()
    {
        window.open("india-tour.html")
    }

function moreDetailsJapan()
    {
        window.open("japan-tour.html")
    }

function moreDetailsChina()
    {
        window.open("china-tour.html")
    }


// next-prev btn
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const slides = document.querySelectorAll('.slide');
const numberOfSlides = slides.length;
let slideNumber = 0;

//slider next btn
nextBtn.onclick = () =>{
    slides.forEach((slide) =>{
        slide.classList.remove('active');
    });

    slideNumber++;

    if (slideNumber > (numberOfSlides - 1) )
    {
        slideNumber = 0;
    }

    slides[slideNumber].classList.add('active');
}

//slider prev btn
prevBtn.onclick = () =>{
    slides.forEach((slide) =>{
        slide.classList.remove('active');
    });

    slideNumber--;

    if (slideNumber < 0)
    {
        slideNumber = numberOfSlides - 1;
    }

    slides[slideNumber].classList.add('active');
}

// contact us
/* When clicking button */
function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
  }
  
  // Close the dropdown if outside click 
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      var i;
      for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  }