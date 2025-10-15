const slider = document.querySelector('.form__price-slider');
const minValueInput = document.querySelector('.form__price-input--min');
const maxValueInput = document.querySelector('.form__price-input--max');

noUiSlider.create(slider, {
  start: [0, 900],
  connect: true,
  range: {
    min: 0,
    max: 975,
  },
  step: 1,
  format: {
    from: function (formattedValue) {
      return Number(formattedValue);
    },
    to: function (numericValue) {
      return Math.round(numericValue);
    },
  },
});

const formatValues = [
  minValueInput,
  maxValueInput,
];

slider.noUiSlider.on('update', (values, handle) => {
  formatValues[handle].value = values[handle];
});

minValueInput.addEventListener('change', function() {
  slider.noUiSlider.set([this.value, null]);
});

maxValueInput.addEventListener('change', function() {
  slider.noUiSlider.set([null, this.value]);
});
