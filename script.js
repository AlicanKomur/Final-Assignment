document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.title');
    const circle = document.querySelector('.circle');
    const videoBox = document.querySelector('.video-box');
    
    title.addEventListener('click', function() {
        this.style.transform = 'scale(1.1)';
        this.style.color = '#ffeb3b';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.style.color = '#ffffff';
        }, 300);
    });
    
    circle.addEventListener('click', function() {
        this.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
        this.style.transform = 'scale(1.5)';
        
        setTimeout(() => {
            this.style.background = 'linear-gradient(45deg, #74b9ff, #0984e3)';
            this.style.transform = 'scale(1)';
        }, 500);
    });
    
    videoBox.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.02)';
        this.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.2)';
    });
    
    videoBox.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
    });
    
    setInterval(() => {
        const colors = [
            'linear-gradient(45deg, #74b9ff, #0984e3)',
            'linear-gradient(45deg, #fd79a8, #e84393)',
            'linear-gradient(45deg, #fdcb6e, #e17055)',
            'linear-gradient(45deg, #6c5ce7, #a29bfe)'
        ];
        
        circle.style.background = colors[Math.floor(Math.random() * colors.length)];
    }, 3000);
    
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            circle.click();
        }
    });
});