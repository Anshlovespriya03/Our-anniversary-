// Wait until page loads
window.onload = function () {

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Hearts
    const hearts = document.getElementById("hearts");

    if (hearts) {

        setInterval(() => {

            const heart = document.createElement("div");

            heart.innerHTML = "❤️";

            heart.style.position = "absolute";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = "100vh";
            heart.style.fontSize = (20 + Math.random() * 15) + "px";
            heart.style.animation = "floatHeart 7s linear forwards";

            hearts.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 7000);

        }, 800);

    }

    // Petals
    const petals = document.getElementById("petals");

    if (petals) {

        setInterval(() => {

            const petal = document.createElement("div");

            petal.innerHTML = "🌸";

            petal.style.position = "absolute";
            petal.style.left = Math.random() * 100 + "vw";
            petal.style.top = "-30px";
            petal.style.fontSize = "22px";
            petal.style.animation = "fallPetal 9s linear forwards";

            petals.appendChild(petal);

            setTimeout(() => {
                petal.remove();
            }, 9000);

        }, 900);

    }

    // Stars
    const stars = document.getElementById("stars");

    if (stars) {

        for (let i = 0; i < 120; i++) {

            const star = document.createElement("div");

            star.style.position = "absolute";
            star.style.width = "2px";
            star.style.height = "2px";
            star.style.borderRadius = "50%";
            star.style.background = "white";
            star.style.left = Math.random() * 100 + "vw";
            star.style.top = Math.random() * 100 + "vh";
            star.style.opacity = Math.random();

            stars.appendChild(star);

        }

    }

    // Music
    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (music && musicBtn) {

        musicBtn.onclick = function () {

            if (music.paused) {

                music.play();
                musicBtn.innerHTML = "⏸️";

            } else {

                music.pause();
                musicBtn.innerHTML = "🎵";

            }

        }

    }

    // Surprise
    const loveButton = document.getElementById("loveButton");

    if (loveButton) {

        loveButton.onclick = function () {

            alert("❤️ Happy Anniversary ❤️\n\nThank you for every smile, every memory, and every moment.\n\nI hope this little website reminds you how special you are to me.\n\nI Love You ❤️\n\nI know this journey is not as smooth as you thought ive hurt you enough to ask you for a other chance but still weve spent this much together and I say we'll overcome every problems ever coming to us but the thing is i would never let you into any problem anymore");

        }

    }

};