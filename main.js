document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('idea-card');
    const button = document.getElementById('explore-btn');
    const nextBtn = document.getElementById('next-btn');
    const container = document.querySelector('.card-wrapper');
    const mainTitle = document.getElementById('main-title');
    const subTitle = document.getElementById('sub-title');

    const sentences = [
        {
            title: '오늘도 힘내세요!',
            sub: '모든 거대한 도약은 아주 작은 첫 생각에서부터 시작됩니다.',
            btnGradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)',
            btnShadow: 'rgba(37, 99, 235, 0.4)'
        },
        {
            title: '오늘도 해냈어요!',
            sub: '스스로를 믿는 것, 그것이 가장 큰 힘입니다.',
            btnGradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fcd34d 100%)',
            btnShadow: 'rgba(217, 119, 6, 0.4)'
        },
        {
            title: '조금씩 나아지고 있어요.',
            sub: '작은 발걸음도 쌓이면 먼 길을 걷게 됩니다.',
            btnGradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #fb923c 100%)',
            btnShadow: 'rgba(234, 88, 12, 0.4)'
        },
        {
            title: '이대로 계속 가 봅시다.',
            sub: '꾸준함이 재능을 이깁니다.',
            btnGradient: 'linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #4ade80 100%)',
            btnShadow: 'rgba(22, 163, 74, 0.4)'
        }
    ];

    let currentIndex = 0;

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % sentences.length;
        const next = sentences[currentIndex];

        mainTitle.style.opacity = '0';
        subTitle.style.opacity = '0';
        mainTitle.style.transform = 'translateY(10px)';
        subTitle.style.transform = 'translateY(10px)';
        mainTitle.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        subTitle.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        setTimeout(() => {
            mainTitle.textContent = next.title;
            subTitle.textContent = next.sub;
            mainTitle.style.opacity = '1';
            subTitle.style.opacity = '1';
            mainTitle.style.transform = 'translateY(0)';
            subTitle.style.transform = 'translateY(0)';
            nextBtn.style.background = next.btnGradient;
            nextBtn.style.boxShadow = `0 4px 20px ${next.btnShadow}, 0 0 0 1px rgba(255,255,255,0.25) inset`;
        }, 300);
    });

    // Mouse movement effect for card shine and 3D tilt
    container.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        // Calculate mouse position relative to the card
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Update CSS variables for shine gradient
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        // Calculate rotation angles based on mouse offset from center
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 degrees tilt
        const rotateY = ((x - centerX) / centerX) * 10;  // Max 10 degrees tilt

        // Apply tilt transform
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    // Reset card position when mouse leaves
    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
    });

    // Button click animation and interactive sound/sparkle effect (simulated visually)
    button.addEventListener('click', () => {
        // Simple visual feedback: ripple effect and badge text update
        createSparkleWave();
        
        const badge = document.querySelector('.badge');
        badge.textContent = 'Launching...';
        badge.style.background = 'rgba(6, 182, 212, 0.15)';
        badge.style.borderColor = 'rgba(6, 182, 212, 0.3)';
        badge.style.color = '#22d3ee';
        
        // Disable button briefly to prevent double clicks
        button.disabled = true;
        button.style.opacity = '0.7';
        
        setTimeout(() => {
            badge.textContent = 'Idea Room';
            badge.style.background = 'rgba(56, 189, 248, 0.1)';
            badge.style.borderColor = 'rgba(56, 189, 248, 0.2)';
            badge.style.color = '#38bdf8';
            button.disabled = false;
            button.style.opacity = '1';
        }, 2000);
    });

    // Visual ripple sparkle generator
    function createSparkleWave() {
        const body = document.body;
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            // Random styling for particles
            const size = Math.random() * 6 + 4;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            
            // Set random colors from our theme palette
            const colors = ['#3b82f6', '#0ea5e9', '#06b6d4', '#60a5fa', '#ffffff'];
            sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Start position (around the button)
            const rect = button.getBoundingClientRect();
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;
            
            sparkle.style.left = `${startX}px`;
            sparkle.style.top = `${startY}px`;
            sparkle.style.position = 'fixed';
            sparkle.style.borderRadius = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '999';
            sparkle.style.opacity = '1';
            
            // Dynamic destination
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 100 + 50;
            const destX = startX + Math.cos(angle) * distance;
            const destY = startY + Math.sin(angle) * distance;
            
            body.appendChild(sparkle);
            
            // Animate using CSS transition
            setTimeout(() => {
                sparkle.style.transition = 'all 1s cubic-bezier(0.1, 0.8, 0.3, 1)';
                sparkle.style.transform = `translate(${destX - startX}px, ${destY - startY}px) scale(0)`;
                sparkle.style.opacity = '0';
            }, 50);
            
            // Remove after animation finishes
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
});
