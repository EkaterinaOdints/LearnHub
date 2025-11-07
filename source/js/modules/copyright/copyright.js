const setCopyrightDate = () => {
  const copyrightWrapper = document.body.querySelector('[data-copyright-date]');

  const date = new Date().getFullYear();
  copyrightWrapper.textContent = date;
};

export {setCopyrightDate};
