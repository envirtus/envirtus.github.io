/* Envirtus website - custom JS
*/


(function($) {
    "use strict"; 
	
	/* Preloader */
	$(window).on('load', function() {
		var preloaderFadeOutTime = 500;
		function hidePreloader() {
			var preloader = $('.spinner-wrapper');
			setTimeout(function() {
				preloader.fadeOut(preloaderFadeOutTime);
			}, 500);
		}
		hidePreloader();
	});

	
	/* Navbar Scripts */
	// jQuery to collapse the navbar on scroll
    $(window).on('scroll load', function() {
		if ($(".navbar").offset().top > 20) {
			$(".fixed-top").addClass("top-nav-collapse");
		} else {
			$(".fixed-top").removeClass("top-nav-collapse");
		}
    });

	// jQuery for page scrolling feature - requires jQuery Easing plugin
	$(function() {
		$(document).on('click', 'a.page-scroll', function(event) {
			var $anchor = $(this);
			$('html, body').stop().animate({
				scrollTop: $($anchor.attr('href')).offset().top - 70
			}, 600, 'easeInOutExpo');
			event.preventDefault();
		});
	});

    // closes the responsive menu on menu item click
    $(".navbar-nav li a").on("click", function(event) {
    if (!$(this).parent().hasClass('dropdown'))
        $(".navbar-collapse").collapse('hide');
    });


    /* Rotating Text - Morphtext */
	$("#js-rotating").Morphext({
		// The [in] animation type. Refer to Animate.css for a list of available animations.
		animation: "fadeIn",
		// An array of phrases to rotate are created based on this separator. Change it if you wish to separate the phrases differently (e.g. So Simple | Very Doge | Much Wow | Such Cool).
		separator: ",",
		// The delay between the changing of each phrase in milliseconds.
		speed: 2000,
		complete: function () {
			// Called after the entrance animation is executed.
		}
    });
    

    /* Hero carousel - Swiper (fade, progress dots, pause on hover) */
    var heroEl = document.querySelector('.hero-carousel');
    if (heroEl) {
        var DELAY = 6000, timer = null, paused = false;
        var hero = new Swiper('.hero-carousel', { effect: 'fade', fadeEffect: { crossFade: true }, speed: 700, allowTouchMove: true, simulateTouch: true });
        var dotsEl = heroEl.querySelector('.hero-dots');
        heroEl.style.setProperty('--hero-delay', (DELAY / 1000) + 's');
        for (var d = 0; d < hero.slides.length; d++) {
            var b = document.createElement('button'); b.type = 'button'; b.className = 'hero-dot'; b.setAttribute('aria-label', 'Slide ' + (d + 1));
            b.setAttribute('data-i', d); dotsEl.appendChild(b);
        }
        var dots = dotsEl.querySelectorAll('.hero-dot');
        function mark() {
            for (var k = 0; k < dots.length; k++) { dots[k].className = 'hero-dot' + (k < hero.activeIndex ? ' is-done' : (k === hero.activeIndex ? ' is-active' : '')); }
            void dotsEl.offsetWidth;
        }
        function arm() { clearTimeout(timer); if (!paused) { timer = setTimeout(function () { go((hero.activeIndex + 1) % hero.slides.length); }, DELAY); } }
        function go(i) { hero.slideTo(i, 700); }
        hero.on('slideChange', function () { mark(); heroEl.classList.remove('is-paused'); arm(); });
        dotsEl.addEventListener('click', function (e) { var t = e.target.closest('.hero-dot'); if (t) { go(parseInt(t.getAttribute('data-i'), 10)); } });
        heroEl.querySelector('.hero-next').addEventListener('click', function () { go((hero.activeIndex + 1) % hero.slides.length); });
        heroEl.querySelector('.hero-prev').addEventListener('click', function () { go((hero.activeIndex - 1 + hero.slides.length) % hero.slides.length); });
        heroEl.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); heroEl.classList.add('is-paused'); });
        heroEl.addEventListener('mouseleave', function () { paused = false; heroEl.classList.remove('is-paused'); arm(); });
        mark(); arm();
    }

    /* Card Slider - Swiper */
	var cardSlider = new Swiper('.card-slider', {
		autoplay: {
            delay: 4000,
            disableOnInteraction: false
		},
        rewind: true,
        navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev'
		},
		slidesPerView: 2,
		spaceBetween: 20,
        breakpoints: {
            // when window is <= 992px
            992: {
                slidesPerView: 2
            },
            // when window is <= 768px
            768: {
                slidesPerView: 1
            } 
        }
    });

    
    /* Lightbox - Magnific Popup */
	$('.popup-with-move-anim').magnificPopup({
		type: 'inline',
		fixedContentPos: false, /* keep it false to avoid html tag shift with margin-right: 17px */
		fixedBgPos: true,
		overflowY: 'auto',
		closeBtnInside: true,
		preloader: false,
		midClick: true,
		removalDelay: 300,
		mainClass: 'my-mfp-slide-bottom'
    });
    

    /* Gallery filter - simple CSS grid + JS */
    $('.filters-button-group').on('click', 'a', function() {
        var f = $(this).attr('data-filter');
        $('.grid .element-item').each(function() {
            $(this).toggleClass('is-hidden', f !== '*' && !$(this).is(f));
        });
    });

    // change is-checked class on buttons
    $('.button-group').each( function( i, buttonGroup ) {
        var $buttonGroup = $( buttonGroup );
        $buttonGroup.on( 'click', 'a', function() {
            $buttonGroup.find('.is-checked').removeClass('is-checked');
            $( this ).addClass('is-checked');
        });	
    });
    

    /* Counter - CountTo */
	var a = 0;
	$(window).scroll(function() {
		if ($('#counter').length) { // checking if CountTo section exists in the page, if not it will not run the script and avoid errors	
			var oTop = $('#counter').offset().top - window.innerHeight - 150;
			if (a == 0 && $(window).scrollTop() > oTop) {
			$('.counter-value').each(function() {
				var $this = $(this),
				countTo = $this.attr('data-count');
				$({
				countNum: 0
				}).animate({
					countNum: countTo
				},
				{
					duration: 600,
					easing: 'swing',
					step: function() {
					$this.text(Math.floor(this.countNum));
					},
					complete: function() {
					$this.text(this.countNum);
					//alert('finished');
					}
				});
			});
			a = 1;
			}
		}
    });


    /* Back To Top Button */
    // create the back to top button
    $('body').prepend('<a href="body" class="back-to-top page-scroll">Back to Top</a>');
    var amountScrolled = 700;
    $(window).scroll(function() {
        if ($(window).scrollTop() > amountScrolled) {
            $('a.back-to-top').fadeIn('500');
        } else {
            $('a.back-to-top').fadeOut('500');
        }
    });


	/* Removes Long Focus On Buttons */
	$(".button, a, button").mouseup(function() {
		$(this).blur();
	});

})(jQuery);