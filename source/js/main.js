import {mobileVhFix} from './utils/mobile-vh-fix.js';
import {dropdown} from './modules/dropdown/dropdown.js';
import {burgerMenu} from './modules/burger-menu/burger-menu.js';
import {aboutBanner} from './modules/about-banner/about-banner.js';
import {setCopyrightDate} from './modules/copyright/copyright.js';
import './modules/sliders/sliders.js';

// ---------------------------------

window.addEventListener('DOMContentLoaded', () => {

  // Utils
  // ---------------------------------

  mobileVhFix();

  // Modules
  // ---------------------------------

  dropdown();
  burgerMenu();
  aboutBanner();
  setCopyrightDate();
});
