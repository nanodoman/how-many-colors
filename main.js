function changeColor({ target }) {
  document.documentElement.style.setProperty(target.name, target.value);
}

function resetColors() {
  document.documentElement.removeAttribute('style');

  document.querySelectorAll('.color-variable input').forEach((element) => {
    element.value = element.dataset.default;
  });
}
