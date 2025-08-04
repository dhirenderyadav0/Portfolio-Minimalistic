let cursor = document.querySelector('.cursor_cirlce');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.pageX}px`;
    cursor.style.top = `${e.pageY}px`;
    // cursor.style.transform = 'translate(-50%, -50%)';
    });

document.addEventListener('mouseleave', (e) => {
    cursor.style.display=  "none";
    });
    document.addEventListener('mouseenter', (e) => {
    cursor.style.display=  "block";
    });

    
document.addEventListener('click', (e) => {
    cursor.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cursor.style.transform = 'scale(1)';
    }, 150);
});


