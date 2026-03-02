function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

let index = 0;
let images = document.querySelectorAll(".carousel img");

function showImage(i) {
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
}

function next() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showImage(index);
}

function prev() {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    showImage(index);
}
