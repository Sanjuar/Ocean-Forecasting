
document.addEventListener("DOMContentLoaded", function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Allow normal navigation for external links like 'login.html'
            if (targetId.startsWith("#")) { 
                e.preventDefault();
                document.getElementById(targetId.substring(1)).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // News slider animation
    const newsContainer = document.querySelector('.news-container');
    let newsIndex = 0;
    
    function slideNews() {
        newsIndex++;
        if (newsIndex >= newsContainer.children.length) {
            newsIndex = 0;
        }
        newsContainer.style.transform = `translateX(-${newsIndex * 100}%)`;
    }
    
    setInterval(slideNews, 3000);

    // Animated section reveal on scroll
    const sections = document.querySelectorAll('.section');
    function revealSections() {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < window.innerHeight - 100) {
                section.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', revealSections);
    revealSections(); // Call on load

    // Interactive forum cards
    document.querySelectorAll('.forum-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });

    // Parallax scrolling effect for hero section
    window.addEventListener('scroll', function() {
        let offset = window.pageYOffset;
        document.querySelector('.hero').style.backgroundPositionY = offset * 0.5 + 'px';
    });
});
