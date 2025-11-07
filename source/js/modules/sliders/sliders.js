// Swiper 8.4.7
import '../../vendor/swiper';
import '../../vendor/focus-visible-polyfill';

const TABLET_WIDTH_BREAKPOINT = window.matchMedia('(max-width: 1023px)');

const initCategoriesSwiper = () => {
  // eslint-disable-next-line no-undef
  return new Swiper('[data-categories-swiper]', {
    navigation: {
      nextEl: '[data-categories-swiper-button-next]',
      prevEl: '[data-categories-swiper-button-prev]',
    },
    wrapperClass: 'categories-swiper-wrapper-js',
    slideClass: 'categories-swiper-slide-js',
    loop: true,
    spaceBetween: 13,
    centeredSlides: true,
    slidesPerView: 'auto',
  });
};

const initAboutSwiper = () => {
  // eslint-disable-next-line no-undef
  return new Swiper('[data-about-swiper]', {
    navigation: {
      nextEl: '[data-about-swiper-button-next]',
      prevEl: '[data-about-swiper-button-prev]',
    },
    wrapperClass: 'about-swiper-wrapper-js',
    slideClass: 'about-swiper-slide-js',
    loop: true,
    spaceBetween: 12,
    centeredSlides: true,
    slidesPerView: 'auto',
  });
};

let categoriesSwiper;
let aboutSwiper;

if (TABLET_WIDTH_BREAKPOINT.matches) {
  categoriesSwiper = initCategoriesSwiper();
  aboutSwiper = initAboutSwiper();
}

const updateSwipers = () => {
  if (!TABLET_WIDTH_BREAKPOINT.matches) {
    if (categoriesSwiper) {
      categoriesSwiper.destroy(true, true);
      categoriesSwiper = null;
    }

    if (aboutSwiper) {
      aboutSwiper.destroy(true, true);
      aboutSwiper = null;
    }
  } else {
    if (!categoriesSwiper) {
      categoriesSwiper = initCategoriesSwiper();
    }

    if (!aboutSwiper) {
      aboutSwiper = initAboutSwiper();
    }
  }
};

TABLET_WIDTH_BREAKPOINT.addEventListener('change', updateSwipers);
