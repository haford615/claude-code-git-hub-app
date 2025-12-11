class FishingGame {
    constructor() {
        this.score = 0;
        this.highScore = localStorage.getItem('fishingHighScore') || 0;
        this.isCasting = false;
        this.fishBiting = null;
        this.fishTypes = [
            { emoji: '🐟', name: 'Small Fish', points: 10, probability: 0.5 },
            { emoji: '🐠', name: 'Medium Fish', points: 25, probability: 0.3 },
            { emoji: '🐡', name: 'Rare Fish', points: 50, probability: 0.15 },
            { emoji: '⭐', name: 'Legendary Fish', points: 100, probability: 0.05 }
        ];

        this.initElements();
        this.initEventListeners();
        this.updateDisplay();
        this.spawnFish();
    }

    initElements() {
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.castButton = document.getElementById('cast-btn');
        this.reelButton = document.getElementById('reel-btn');
        this.line = document.getElementById('line');
        this.hook = document.getElementById('hook');
        this.fishContainer = document.getElementById('fish-container');
    }

    initEventListeners() {
        this.castButton.addEventListener('click', () => this.castLine());
        this.reelButton.addEventListener('click', () => this.reelIn());
    }

    updateDisplay() {
        this.scoreElement.textContent = this.score;
        this.highScoreElement.textContent = this.highScore;
    }

    getRandomFish() {
        const random = Math.random();
        let cumulativeProbability = 0;

        for (let fish of this.fishTypes) {
            cumulativeProbability += fish.probability;
            if (random <= cumulativeProbability) {
                return fish;
            }
        }

        return this.fishTypes[0];
    }

    spawnFish() {
        setInterval(() => {
            if (Math.random() < 0.3) {
                const fish = document.createElement('div');
                fish.className = 'fish';
                fish.textContent = this.fishTypes[Math.floor(Math.random() * this.fishTypes.length)].emoji;
                fish.style.top = `${Math.random() * 70 + 20}%`;
                fish.style.animationDuration = `${Math.random() * 4 + 6}s`;

                this.fishContainer.appendChild(fish);

                setTimeout(() => {
                    fish.remove();
                }, 10000);
            }
        }, 2000);
    }

    castLine() {
        if (this.isCasting) return;

        this.isCasting = true;
        this.castButton.disabled = true;
        this.line.classList.add('cast');

        const waitTime = Math.random() * 3000 + 2000;

        setTimeout(() => {
            this.fishBiting = this.getRandomFish();
            this.hook.style.animation = 'bite 0.3s ease-in-out infinite';
            this.reelButton.disabled = false;

            const biteTimeout = setTimeout(() => {
                if (this.isCasting) {
                    this.resetLine();
                    this.showNotification('The fish got away! 😔', '#ff6b6b');
                }
            }, 2000);

            this.reelButton.onclick = () => {
                clearTimeout(biteTimeout);
                this.reelIn();
            };
        }, waitTime);
    }

    reelIn() {
        if (!this.isCasting || !this.fishBiting) return;

        this.reelButton.disabled = true;
        this.hook.style.animation = '';

        this.score += this.fishBiting.points;

        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('fishingHighScore', this.highScore);
        }

        this.updateDisplay();
        this.showNotification(
            `${this.fishBiting.emoji} Caught ${this.fishBiting.name}! +${this.fishBiting.points} points!`,
            '#51cf66'
        );

        this.createCatchEffect();

        setTimeout(() => {
            this.resetLine();
        }, 1000);
    }

    resetLine() {
        this.isCasting = false;
        this.fishBiting = null;
        this.line.classList.remove('cast');
        this.hook.style.animation = '';
        this.castButton.disabled = false;
        this.reelButton.disabled = true;
    }

    showNotification(message, color) {
        const notification = document.createElement('div');
        notification.className = 'catch-notification';
        notification.textContent = message;
        notification.style.background = color;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }

    createCatchEffect() {
        const colors = ['#FFD700', '#FFA500', '#FF6347', '#00CED1'];

        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = '✨';
                particle.style.position = 'fixed';
                particle.style.left = '50%';
                particle.style.top = '50%';
                particle.style.fontSize = '24px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1001';

                const angle = (Math.PI * 2 * i) / 20;
                const velocity = 100 + Math.random() * 100;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                particle.style.animation = `particle-${i} 1s ease-out forwards`;

                const keyframes = `
                    @keyframes particle-${i} {
                        to {
                            transform: translate(${tx}px, ${ty}px);
                            opacity: 0;
                        }
                    }
                `;

                const style = document.createElement('style');
                style.textContent = keyframes;
                document.head.appendChild(style);

                document.body.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                    style.remove();
                }, 1000);
            }, i * 20);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FishingGame();
});
