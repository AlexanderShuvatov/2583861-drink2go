const previousSlideButton = document.querySelector('.slider__button--previous');
const nextSlideButton = document.querySelector('.slider__button--next');
const previewSlides = document.querySelectorAll('.preview');
const sliderStepsContainer = document.querySelector('.slider__steps');
const steps = document.querySelectorAll('.slider__step-button');
const currentOpenedSlide = document.querySelector('.preview--opened');

let currentSlideIndex = [...previewSlides].indexOf(currentOpenedSlide);

const showSlide = (index) => {
  previewSlides[currentSlideIndex].classList.remove('preview--opened');
  steps[currentSlideIndex].classList.remove('slider__step-button--active');
  currentSlideIndex = index;
  previewSlides[currentSlideIndex].classList.add('preview--opened');
  steps[currentSlideIndex].classList.add('slider__step-button--active');
  if (currentSlideIndex === 0) {
    previousSlideButton.disabled = true;
  } else {
    previousSlideButton.disabled = false;
  }
  if (currentSlideIndex === [...previewSlides].length - 1) {
    nextSlideButton.disabled = true;
  } else {
    nextSlideButton.disabled = false;
  }
};

const sliderPreviousButtonHandler = () => {
  previousSlideButton.addEventListener('click', () => {
    showSlide(currentSlideIndex - 1);
  });
};

const sliderNextButtonHandler = () => {
  nextSlideButton.addEventListener('click', () => {
    showSlide(currentSlideIndex + 1);
  });
};

const sliderStepButtonsHandler = () => {
  sliderStepsContainer.addEventListener('click', (evt) => {
    if (evt.target.matches('.slider__step-button--first') && currentSlideIndex !== 0) {
      showSlide(0);
    } else if (evt.target.matches('.slider__step-button--second') && currentSlideIndex !== 1) {
      showSlide(1);
    } else if (evt.target.matches('.slider__step-button--third') && currentSlideIndex !== 2) {
      showSlide(2);
    }
  });
};

export { sliderPreviousButtonHandler, sliderNextButtonHandler, sliderStepButtonsHandler };
