document.addEventListener("DOMContentLoaded", function () {

    const typingElement = document.querySelector(".typing");
    if (!typingElement) return;

    const words = [
        "processos empresariais",
        "sistemas corporativos",
        "fluxos operacionais",
        "soluções escaláveis"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        typingElement.textContent =
            currentWord.substring(0, charIndex);

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(typeEffect, 80);

        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 40);

        } else {

            if (!isDeleting) {
                setTimeout(() => isDeleting = true, 1200);
            } else {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            setTimeout(typeEffect, 100);
            return;
        }
    }

    typeEffect();
});