/*========== Header Section ===========*/
const navBer = document.querySelector("#navber");
const navMenu = document.querySelector("#nav-menu");
const menuBtn = document.querySelector("#menubtn");
const closeBtn = document.querySelector("#closebtn");
const dropMenu = document.querySelector("#dropMenu");
const dropDown = document.querySelector("#dropDown");
const dropMenu1 = document.querySelector("#dropMenu1");
// const dropDown1 = document.querySelector("#dropDown1");
const dropMenu2 = document.querySelector("#dropMenu2");
const dropDown2 = document.querySelector("#dropDown2");
const dropMenu3 = document.querySelector("#dropMenu3");
const dropDown3 = document.querySelector("#dropDown3");
const dropMenu4 = document.querySelector("#dropMenu4");
const dropDown4 = document.querySelector("#dropDown4");
const navdropMenu = document.querySelector("#navdropMenu");
const navDropdown1 = document.querySelector("#navDropdown1");

dropMenu.onclick = ()=>{
    dropDown.classList.toggle("active");
    dropMenu.classList.toggle("active");
}

// dropMenu1.onclick = ()=>{
//     dropDown1.classList.toggle("active");
//     dropMenu1.classList.toggle("active");
// }

dropMenu2.onclick = ()=>{
  dropDown2.classList.toggle("active");
  dropMenu2.classList.toggle("active");
}

dropMenu3.onclick = ()=>{
  dropDown3.classList.toggle("active");
  dropMenu3.classList.toggle("active");
}

dropMenu4.onclick = ()=>{
  dropDown4.classList.toggle("active");
  dropMenu4.classList.toggle("active");
}

// navdropMenu.onclick = ()=>{
//     navDropdown1.classList.toggle("active");
//     navdropMenu.classList.toggle("active");
//   }


menuBtn.onclick = ()=>{
    navMenu.classList.add("active");
    menuBtn.classList.add("hide");
}


closeBtn.onclick = ()=>{
    navMenu.classList.remove("active");
    menuBtn.classList.remove("hide");
}










/*========== Header Scroll Section ===========*/
const headerNavber = document.querySelector(".headerNavber");



window.onscroll = function () {
  if(document.documentElement.scrollTop > 20){
     headerNavber.classList.add("active");
  }else{
     headerNavber.classList.remove("active");
  }
}




// Animation on Scroll initializing
// AOS.init();







/*========== Products Section ===========*/

var swiper = new Swiper(".product_container", {
  spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
  },
  // grabCursor: true,
//   autoplay: {
//     delay: 1,
//     disableOnInteraction: true,
// },
// speed: 3000,
  navigation: {
    nextEl: ".fa-angle-right",
    prevEl: ".fa-angle-left",
  },
  
  breakpoints: {
    350: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  },
});










  







