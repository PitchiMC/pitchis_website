document.addEventListener('DOMContentLoaded', () => {
    const follower = document.querySelector('.cursor-follower');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.locbar_text');

    // 1. Cursor-Glow
    let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        if (follower) {
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
        }
        requestAnimationFrame(animate);
    }
    animate();

    // 2. Scroll-Spy
    window.addEventListener('scroll', () => {
        let current = "";

        sections.forEach((section) => {
            if (window.scrollY >= section.offsetTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (current && link.getAttribute("href").includes("#" + current)) {
                link.classList.add("active");
            }
        });
    });
});
