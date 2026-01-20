const images = [
  "./assets/first.png",
  "./assets/second.png",
  "./assets/third.png",
];

let index = 0;

const image = document.getElementById("slide");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

const showSlide = (i) => {
  image.src = images[i];
};

// const showSlide = (i) => {
//   image.classList.add("fade-out");

//   setTimeout(() => {
//     image.src = images[i];
//     image.classList.remove("fade-out");
//   }, 1000);
// };

nextButton.addEventListener("click", () => {
  if (index === 2) {
    index = 0;
  } else {
    index = index + 1;
  }
  showSlide(index);
});

prevButton.addEventListener("click", () => {
  if (index === 0) {
    index = 2;
  } else {
    index = index - 1;
  }
  showSlide(index);
});

const delay = (ms) => {
  return new Promise((resolve) => {
    return setTimeout(() => {
      resolve();
    }, ms);
  });
};

const autoPlay = async () => {
  while (true) {
    await delay(3000);
    if (index === 2) {
      index = 0;
    } else {
      index = index + 1;
    }
    showSlide(index);
  }
};

autoPlay();
