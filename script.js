const circle = document.querySelector(".cta__quote--circle");
const text = "Modern . Minimalist .";
const characters = text.split("");
const angleStep = 360 / characters.length;

characters.forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.transform = `rotate(${i * angleStep}deg)`;
    circle.appendChild(span);
})