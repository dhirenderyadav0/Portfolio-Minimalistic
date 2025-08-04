 gsap.from("nav", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  gsap.from("nav .logo", {
    x: -50,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power2.out"
  });

  gsap.from("nav .links", {
    y: -20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    delay: 0.4,
    ease: "back.out(1.7)"
  });

  gsap.from(".dropdown", {
    scale: 0.8,
    opacity: 0,
    duration: 0.5,
    delay: 0.8,
    ease: "back.out(1.7)"
  });