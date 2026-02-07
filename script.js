// for search
let searchForm = document.querySelector('.search-form');           
document.querySelector('#search-btn').onclick = () =>
{
    searchForm.classList.toggle('active');
// *****************************************
    shoppingCart.classList.remove('active'); cx
    loginForm.classList.remove('active');
    navebar.classList.remove('active');
// *****************************************    

}
// for cart
let shoppingCart = document.querySelector('.shopping-cart');           
document.querySelector('#cart-btn').onclick = () =>
{
    shoppingCart.classList.toggle('active');
// **********************************
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navebar.classList.remove('active');
// **********************************    
}

// for login
let loginForm = document.querySelector('.login-form');           
document.querySelector('#login-btn').onclick = () =>
{
    loginForm.classList.toggle('active');
 // ********************
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navebar.classList.remove('active');
 // *********************   
}

let navebar = document.querySelector('.navebar');           
document.querySelector('#menu-btn').onclick = () =>
{
    navebar.classList.toggle('active');
    // ********************
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    // ********************** 
}

window.onscroll = () =>
{
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navebar.classList.remove('active');
    
    
}

var swiper = new Swiper(".product-slider", {
      loop:true,
      spaceBetween: 20,
    
      autoplay: {
        delay:2500,
        disableOnInteraction:false,
      },
 
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
         
        },
        1024: {
          slidesPerView: 3,
        
        },
      },
    });

    /******************** */

    var swiper = new Swiper(".review-slider", {
      loop:true,
      spaceBetween: 20,
    
      autoplay: {
        delay:2500,
        disableOnInteraction:false,
      },
 
      breakpoints: {
        0: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
         
        },
        1024: {
          slidesPerView: 3,
        
        },
      },
    });