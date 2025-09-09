

// typewriter

let wrapper
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

async function writingAll(stringTarget, container) {
  wrapper = document.querySelector('[' + container + ']')
  const stringsContainer = document.getElementsByClassName(stringTarget)

  while (wrapper) {
    for (i = 0; i < stringsContainer.length; i++) {
      const string = stringsContainer[i].textContent
      await write(string)
      await sleep(1000)
      await erase()
      await sleep(1000)
    };
  }
};

async function write(text) {
  let index = 0
  while (index < text.length) {
    const timeout = 100
    await sleep(timeout)
    index++
    wrapper.innerHTML = text.substring(0, index)
  }
};


async function erase() {
  while (wrapper.textContent.length) {
    const timeout = 100
    await sleep(timeout)
    wrapper.textContent = wrapper.textContent.substring(0, wrapper.textContent.length - 2)
  }
};

writingAll('item', 'data-text');




// foot

const buttons = document.querySelectorAll('.animated-button button');

buttons.forEach(button => {
  // Hover animation
  button.addEventListener('mouseover', () => {
    button.style.transition = "transform 0.4s, background-color 0.4s";
    button.style.transform = "scale(1.1)";
    button.style.backgroundColor = "rgba(234, 94, 94, 1)";
  });

  // Return to original state when hover ends
  button.addEventListener('mouseout', () => {
    button.style.transform = "scale(1)";
    button.style.backgroundColor = "rgba(179, 104, 196, 0.89)";
  });

  // Click animation
  button.addEventListener('click', () => {
    button.style.transition = "transform 0.2s, background-color 0.4s";
    button.style.transform = "scale(1.2)";
    button.style.backgroundColor = "rgba(234, 94, 94, 1)";

    setTimeout(() => {
      button.style.transform = "scale(1)";
      button.style.backgroundColor = "rgba(179, 104, 196, 0.89)";
    }, 300);
  });
});







