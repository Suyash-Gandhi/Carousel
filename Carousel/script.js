let index = 0;
const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
const total = dots.length;

function update() {
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

function move(dir) {
    index = (index + dir + total) % total;
    update();
}

function goTo(i) {
    index = i;
    update();
}

update();
