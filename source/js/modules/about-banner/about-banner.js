const aboutBanner = () => {
  const about = document.querySelector('[data-about-banner-block]');
  const infoCollection = about.querySelectorAll('[data-about-banner]:not(.swiper-slide-duplicate)');
  const inputCollection = about.querySelectorAll('[data-about-button]');

  let activeInfo;
  let activeButton;

  const updateActiveInput = (evt) => {
    const newActiveButton = evt.target.parentElement;
    const newActiveButtonInput = newActiveButton.querySelector('[data-about-button]');
    const newActiveButtonInputId = newActiveButtonInput.dataset.aboutButton;

    activeButton.classList.remove('is-active');
    newActiveButton.classList.add('is-active');

    activeButton = newActiveButton;

    updateActiveInfo(newActiveButtonInputId);
  };

  const updateActiveInfo = (inputId) => {
    activeInfo.classList.remove('is-active');

    infoCollection.forEach((infoItem) => {
      if (infoItem.dataset.aboutBanner === inputId) {
        infoItem.classList.add('is-active');
        activeInfo = infoItem;
      }
    });
  };

  inputCollection.forEach((input) => {
    if (input.parentElement.classList.contains('is-active')) {
      activeButton = input.parentElement;
      activeInfo = Array.from(infoCollection).find((item) => item.dataset.aboutBanner === input.dataset.aboutButton);
    }

    input.addEventListener('input', updateActiveInput);
  });
};

export {aboutBanner};
