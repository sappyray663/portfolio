window.addEventListener('DOMContentLoaded', () => {
    const comet = document.getElementById('comet');
    if (!comet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
    let cometX = mouseX, cometY = mouseY;
    const maxVelocity = 4, orbitRadius = 60, orbitSpeed = 0.05;
    let angle = 0, isDragging = false, frame = 0;

    // Mouse + touch tracking
    window.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
    window.addEventListener('touchmove', (e) => {
        const t = e.touches[0];
        mouseX = t.clientX; mouseY = t.clientY;
    }, { passive: true });

    // Drag
    const startDrag = (e) => { isDragging = true; comet.style.cursor = 'grabbing'; e.preventDefault(); };
    const endDrag = () => { isDragging = false; comet.style.cursor = 'grab'; };
    comet.addEventListener('mousedown', startDrag);
    comet.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);

    function animate() {
        if (isDragging) {
            cometX = mouseX; cometY = mouseY;
        } else {
            const dx = mouseX - cometX, dy = mouseY - cometY;
            const distance = Math.hypot(dx, dy);
            if (distance < orbitRadius + 5) {
                angle += orbitSpeed;
                cometX += (mouseX + Math.cos(angle) * orbitRadius - cometX) * 0.1;
                cometY += (mouseY + Math.sin(angle) * orbitRadius - cometY) * 0.1;
            } else {
                cometX += (dx / distance) * maxVelocity;
                cometY += (dy / distance) * maxVelocity;
                angle = Math.atan2(cometY - mouseY, cometX - mouseX);
            }
        }
        comet.style.left = cometX + 'px';
        comet.style.top = cometY + 'px';
        if (++frame % 3 === 0) createTrail(cometX, cometY); // throttled: fewer DOM nodes
        requestAnimationFrame(animate);
    }

    function createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'comet-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        requestAnimationFrame(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'translate(-50%, -50%) scale(0)';
        });
        setTimeout(() => trail.remove(), 550);
    }

    setTimeout(() => {
        comet.style.display = 'block';
        setTimeout(() => { comet.style.opacity = '1'; }, 50);
        animate();
    }, 300);
});
