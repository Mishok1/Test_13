const button = document.querySelector('#button');
const buttonText = document.querySelector('#button span');

button.addEventListener('click', () => {
  const text = buttonText.textContent;

  navigator.clipboard.writeText(text)
    .then(() => {
      buttonText.disabled = true;
      button.classList.add('promocode__button--copied');

      setTimeout(() => {
        buttonText.disabled = false;
        button.classList.remove('promocode__button--copied');
      }, 1500);
    });
});
