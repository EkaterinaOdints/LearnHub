const dropdown = () => {
  const dropdownCollection = document.querySelectorAll('[data-dropdown]');
  let opennedDropdownCounter = 0;

  const openDropdown = (item) => {
    item.classList.add('is-active');

    document.addEventListener('click', onOutsideClick);
    document.addEventListener('keydown', onEscapeClick);

    opennedDropdownCounter++;
  };

  const closeDropdown = (item) => {
    if (!item.classList.contains('is-active')) {
      return;
    }

    item.classList.remove('is-active');

    opennedDropdownCounter--;

    if (opennedDropdownCounter <= 0) {
      document.removeEventListener('click', onOutsideClick);
      document.removeEventListener('keydown', onEscapeClick);
    }
  };

  const closeAllDropdowns = () => {
    dropdownCollection.forEach((item) => {
      closeDropdown(item);
    });
  };

  dropdownCollection.forEach((item) => {
    item.querySelector('[data-dropdown-title]').addEventListener('click', () => {
      if (!item.classList.contains('is-active')) {
        openDropdown(item);
      } else {
        closeDropdown(item);
      }
    });
  });

  function onOutsideClick(evt) {
    if (Array.from(dropdownCollection).some((list) => evt.composedPath().includes(list))) {
      return null;
    } else {
      return closeAllDropdowns();
    }
  }

  function onEscapeClick(evt) {
    if (evt.code === 'Escape') {
      return closeAllDropdowns();
    } else {
      return null;
    }
  }
};

export {dropdown};
