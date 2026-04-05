const header = document.querySelector('.header');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dots = document.querySelectorAll('.dots span');

const imgArr = [
    './images/bg.png',
    './images/ban1.png',
    './images/ban2.png'
];

let currentIndex = 0;
let timer = null;

function changeBg(index) {
    currentIndex = index;
    header.style.backgroundImage = `url(${imgArr[currentIndex]})`;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

function goNext() {
    currentIndex++;
    if (currentIndex >= imgArr.length) currentIndex = 0;
    changeBg(currentIndex);
}

function goPrev() {
    currentIndex--;
    if (currentIndex < 0) currentIndex = imgArr.length - 1;
    changeBg(currentIndex);
}

prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        changeBg(i);
    });
});

timer = setInterval(goNext, 3000);

header.addEventListener('mouseenter', () => {
    clearInterval(timer);
});
header.addEventListener('mouseleave', () => {
    timer = setInterval(goNext, 3000);
});