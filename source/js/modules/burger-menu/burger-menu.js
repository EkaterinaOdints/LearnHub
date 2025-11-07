const burgerMenu = () => {
  const body = document.querySelector('body');
  const header = body.querySelector('[data-header]');
  const menu = body.querySelector('[data-menu]');
  const menuButton = body.querySelector('[data-menu-button]');

  let isMenuOpened = false;

  const openMenu = () => {
    body.classList.add('overlay');
    header.classList.add('is-open');
    menuButton.classList.add('is-active');

    document.addEventListener('click', onDocumentClick);

    isMenuOpened = true;
  };

  const closeMenu = () => {
    body.classList.remove('overlay');
    header.classList.remove('is-open');
    menuButton.classList.remove('is-active');

    document.removeEventListener('click', onDocumentClick);

    isMenuOpened = false;
  };

  const onToggleMenu = () => {
    if (isMenuOpened) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  function onDocumentClick(evt) {
    if (evt.composedPath().includes(menu)) {
      return null;
    } else {
      return closeMenu();
    }
  }

  menuButton.addEventListener('click', onToggleMenu);
};

export {burgerMenu};
