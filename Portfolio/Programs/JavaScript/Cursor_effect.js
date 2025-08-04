window.addEventListener("DOMContentLoaded", () => {
            const cursor = document.querySelector(".cursor-circle");

            let mouseX = 0;
            let mouseY = 0;

            window.addEventListener("mousemove", (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });
        
            gsap.ticker.add(() => {
                gsap.to(cursor, {
                    x: mouseX,
                    y: mouseY,
                    duration: 0.2,
                    ease: "power3.out"
                });
            });
        });
