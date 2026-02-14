const envelopeLid = document.querySelector('.envelope-lid');
const valentines = document.querySelectorAll('.heart');
const card = document.querySelector('.valentines-card');
const music = document.getElementById('music');
const container = document.querySelector('.container');

// Add click event listeners to all heart elements
valentines.forEach((h) => {
    h.addEventListener('click', () => {
        envelopeLid.style.zIndex = '3';
        envelopeLid.classList.add('open');
        music.play();

        // Show the card after the envelope opens
        setTimeout(() => {
            card.classList.add('show');
            envelopeLid.style.zIndex = '0';

            for (let i = 0; i < 5; i++) {
                const heart = document.createElement('div');
                heart.classList.add('hearts');
                heart.style.position = 'absolute';
                heart.style.fontSize = '30px';
                heart.style.left = `${Math.random() * 85}%`;
                heart.style.top = '120px';
                heart.style.animationDelay = `${Math.random() * 2}s`;
                heart.innerHTML = '❤️';
                container.appendChild(heart);
                setTimeout(() => {
                    heart.remove();
                }, 13000);
            }
        }, 1000);

        // Hide the card
        setTimeout(() => {
            card.classList.add('hide');
            // Close the envelope after the card hides
            setTimeout(() => {
                envelopeLid.style.zIndex = '3';
                envelopeLid.classList.add('close');
                // Remove all the classes added to make the card reusable
                setTimeout(() => {
                    envelopeLid.classList.remove('open');
                    envelopeLid.classList.remove('close');
                    card.classList.remove('show');
                    card.classList.remove('hide');
                }, 1000);
            }, 1000);
        }, 14300);
    });
});
