const playlist = document.getElementById("ul_playlist");
const slides = playlist.querySelectorAll("li");

let index = 0;

function afficherImage() {
    playlist.scrollTo({
        left: index * playlist.clientWidth,
        behavior: "smooth"
    });
}

document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % slides.length;
    afficherImage();
});

document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    afficherImage();
});