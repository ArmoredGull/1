document.addEventListener('DOMContentLoaded', function () {
    // Слайдер партнеров
    new Swiper('.partners-slider', {
        slidesPerView: 4,
        spaceBetween: 20,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            1400: {
                slidesPerView: 3
            }
        }
    });

    // Слайдер новостей
    new Swiper('.news-slider', {
        slidesPerView: 3,
        spaceBetween: 20,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            1400: {
                slidesPerView: 2
            }
        }
    });
});