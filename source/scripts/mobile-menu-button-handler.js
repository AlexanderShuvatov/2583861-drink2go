const mobileMenu = document.querySelector('.site-navigation__list');
const menuButton = document.querySelector('.header__menu-button');

const onMenuButtonClick = () => {
  mobileMenu.classList.toggle('site-navigation__list--opened');
  menuButton.classList.toggle('header__menu-button--opened');
};

const mobileMenuButtonHandler = () => {
  menuButton.addEventListener('click', onMenuButtonClick);
};

export {mobileMenuButtonHandler};
