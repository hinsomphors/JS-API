
        // Add interactive effects
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.floating-card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-10px) rotate(0deg) scale(1.05)';
                });
                
                card.addEventListener('mouseleave', () => {
                    const rotations = {
                        0: '-3deg',
                        1: '6deg',
                        2: '-6deg'
                    };
                    
                    const index = Array.from(cards).indexOf(card);
                    card.style.transform = `rotate(${rotations[index]})`;
                });
            });
            
            // Create additional particles
            const heroSection = document.querySelector('.hero-section');
            for (let i = 0; i < 8; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                particle.style.width = `${Math.random() * 10 + 5}px`;
                particle.style.height = particle.style.width;
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;
                particle.style.animationDelay = `${Math.random() * -15}s`;
                particle.style.animationDuration = `${15 + Math.random() * 10}s`;
                
                const colors = ['purple-300', 'indigo-300', 'blue-300', 'cyan-300'];
                particle.classList.add(`bg-${colors[Math.floor(Math.random() * colors.length)]}`);
                
                heroSection.appendChild(particle);
            }
        });