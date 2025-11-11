

// Navbar

 const userLinksBtn = document.getElementById('userLinksBtn');
  const switchAccountBtn = document.getElementById('switchAccountBtn');
  const userLinksPopup = document.getElementById('userLinksPopup');
  const switchAccountPopup = document.getElementById('switchAccountPopup');

  function togglePopup(popup) {
    popup.classList.toggle('hidden');
  }

  userLinksBtn.addEventListener('click', () => {
    togglePopup(userLinksPopup);
    switchAccountPopup.classList.add('hidden');
  });

  switchAccountBtn.addEventListener('click', () => {
    togglePopup(switchAccountPopup);
    userLinksPopup.classList.add('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!userLinksBtn.contains(e.target) && !userLinksPopup.contains(e.target)) {
      userLinksPopup.classList.add('hidden');
    }
    if (!switchAccountBtn.contains(e.target) && !switchAccountPopup.contains(e.target)) {
      switchAccountPopup.classList.add('hidden');
    }
  });

    // Search model
    $('.search-switch').on('click', function () {
        $('.search-model').fadeIn(400);
    });

    $('.search-close-switch').on('click', function () {
        $('.search-model').fadeOut(400, function () {
            $('#search-input').val('');
        });
    });

    // Sign Up Form
$('.signup-switch').on('click', function () {
    $('.signup-section').fadeIn(400); // show signup form
    $('.header-section, .navbar, .nav-menu, .main-header').fadeOut(300); // hide navbar (adjust class name)
});

$('.signup-close').on('click', function () {
    $('.signup-section').fadeOut(400); // hide signup form
    $('.header-section, .navbar, .nav-menu, .main-header').fadeIn(300); // show navbar again
});

$(".mobile-menu").slicknav({
    prependTo: '#mobile-menu-wrap',
    allowParentLinks: true
});


    /*------------------
        Hero Slider
    --------------------*/
    var hero_s = $(".hero-slider");
    hero_s.owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: true,
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: false
    });

    /*------------------
        Trending Slider
    --------------------*/
    $(".trending-slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: false,
        nav: true,
        navText: ['<span class="arrow_carrot-left"></span>', '<span class="arrow_carrot-right"></span>'],
        dotsEach: 2,
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true
    });

  // News 
  
let mainSliderSelector = '.main-slider',
    navSliderSelector = '.nav-slider';

// Main Slider
let mainSliderOptions = {
  loop: true,
  speed:1000,
  parallax:true,
  autoplay:{
    delay:3000
  },
  loopAdditionalSlides: 10,
  grabCursor: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  on: {
    init: function(){
      this.autoplay.stop();
    },
    imagesReady: function(){
      this.el.classList.remove('loading');
      this.autoplay.start();
    }
  }
};
let mainSlider = new Swiper(mainSliderSelector, mainSliderOptions);

// Navigation Slider
let navSliderOptions = {
      loop: true,
      loopAdditionalSlides: 10,
      speed:1000,
      spaceBetween: 5,
      slidesPerView: 5,
      centeredSlides : true,
      touchRatio: 0.2,
      slideToClickedSlide: true,
      direction: 'vertical',
      on: {
        imagesReady: function(){
          this.el.classList.remove('loading');
        },
        click: function(){
          mainSlider.autoplay.stop();
        }
      }
    };
let navSlider = new Swiper(navSliderSelector, navSliderOptions);

// Matching sliders
mainSlider.controller.control = navSlider;
navSlider.controller.control = mainSlider;
  

// Update News Slider

  $(".un-slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: false,
        nav: true,
        navText: ['<span class="arrow_carrot-left"></span>', '<span class="arrow_carrot-right"></span>'],
        smartSpeed: 1200,
        autoHeight: false,
        dotsEach: 2,
        autoplay: true
    });


    /*------------------------
        Video Guide Slider
    --------------------------*/
    $(".vg-slider").owlCarousel({
        loop: true,
        margin: 0,
        items: 1,
        dots: false,
        nav: true,
        navText: ['<span class="arrow_carrot-left"></span>', '<span class="arrow_carrot-right"></span>'],
        smartSpeed: 1200,
        autoHeight: false,
        autoplay: true
    });

    /*------------------------
        Gallery Slider
    --------------------------*/
$(document).ready(function(){
  $(".updates-carousel").owlCarousel({
    loop:true,
    margin:15,
    nav:true,
    autoplay:true,
    autoplayTimeout:3000,
    autoplayHoverPause:true,
    responsive:{
        0:{ items:1 },
        576:{ items:2 },
        768:{ items:2 },
        992:{ items:3 },
        1200:{ items:4 }
    }
  });
});

document.querySelectorAll('.circle-progress').forEach(circle => {
    let value = circle.getAttribute('data-value');
    let color = circle.getAttribute('data-color');
    let degree = (value / 100) * 360;
    circle.style.background = `conic-gradient(${color} 0deg, ${color} ${degree}deg, #555 ${degree}deg 360deg)`;
});


    /*------------------
        Video Popup
    --------------------*/
    $('.video-popup').magnificPopup({
        type: 'iframe'
    });

    /*------------------
        Barfiller
    --------------------*/
    $('#bar-1').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar-2').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar-3').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar-4').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar-5').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });
    $('#bar-6').barfiller({
        barColor: '#ffffff',
        duration: 2000
    });

    /*------------------
        Circle Progress
    --------------------*/
    $('.circle-progress').each(function () {
        var cpvalue = $(this).data("cpvalue");
        var cpcolor = $(this).data("cpcolor");
        var cpid = $(this).data("cpid");

        $(this).append('<div class="' + cpid + '"></div><div class="progress-value"></div>');

        if (cpvalue < 100) {

            $('.' + cpid).circleProgress({
                value: '0.' + cpvalue,
                size: 40,
                thickness: 2,
                startAngle: -190,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        } else {
            $('.' + cpid).circleProgress({
                value: 1,
                size: 40,
                thickness: 5,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        }
    });

    $('.circle-progress-1').each(function () {
        var cpvalue = $(this).data("cpvalue");
        var cpcolor = $(this).data("cpcolor");
        var cpid = $(this).data("cpid");

        $(this).append('<div class="' + cpid + '"></div><div class="progress-value"></div>');

        if (cpvalue < 100) {

            $('.' + cpid).circleProgress({
                value: '0.' + cpvalue,
                size: 60,
                thickness: 2,
                startAngle: -190,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        } else {
            $('.' + cpid).circleProgress({
                value: 1,
                size: 60,
                thickness: 5,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        }
    });

    $('.circle-progress-2').each(function () {
        var cpvalue = $(this).data("cpvalue");
        var cpcolor = $(this).data("cpcolor");
        var cpid = $(this).data("cpid");

        $(this).append('<div class="' + cpid + '"></div><div class="progress-value"></div>');

        if (cpvalue < 100) {

            $('.' + cpid).circleProgress({
                value: '0.' + cpvalue,
                size: 200,
                thickness: 5,
                startAngle: -190,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        } else {
            $('.' + cpid).circleProgress({
                value: 1,
                size: 200,
                thickness: 5,
                fill: cpcolor,
                emptyFill: "rgba(0, 0, 0, 0)"
            });
        }
    });
(jQuery);

// Footer

  // small helper for sample nav
  function nav(u){ alert('Link placeholder — replace with real URL: ' + u) }

  // year autofill
  document.getElementById('year').textContent = new Date().getFullYear();

  // subscription (client-side demo behavior)
  const form = document.getElementById('newsForm');
  const email = document.getElementById('email');
  const msg = document.getElementById('newsMsg');
  const btn = document.getElementById('btnSubscribe');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const val = email.value.trim();
    if(!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){
      showMessage('Please enter a valid email address', true);
      email.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Subscribing...';

    // demo: pretend to send and show success (replace with real request)
    setTimeout(() => {
      showMessage('Thanks — you are now subscribed! ✨', false);
      btn.disabled = false;
      btn.textContent = 'Subscribe';
      email.value = '';
    }, 900);
  });

  function showMessage(text, isError){
    msg.textContent = text;
    msg.classList.remove('hidden');
    msg.style.color = isError ? '#ffb4b4' : '#bff6d6';
    // hide after a bit
    clearTimeout(msg._hideTimer);
    msg._hideTimer = setTimeout(()=>{ msg.classList.add('hidden') }, 4500);
  }


