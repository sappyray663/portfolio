import { useEffect, useRef } from 'react';
import useTitle from '../hooks/useTitle.js';
import '../styles/journey.css';

const INTRO = [
  ['+ MY ORIGIN', 'I was born in Siliguri, India. "City of Hospitality" is an informal nickname for Siliguri, emphasizing its role as a creative, intentional, and purposeful driven city.'],
  ['+ MY GROWTH', 'Since childhood, I was drawn to creating — through sketches, rhythm, and little experiments. Later, that spark found its voice in musical instruments.'],
  ['+ MY HOBBIES', 'My story began with guitar: I played in contests, produced my own songs, and shared music with friends.'],
];

const TIMELINE = [
  ['THE WORLD OF RHYTHM AND FLOW SHAPED MY UNDERSTANDING OF CREATIVITY - AS MOVEMENT, TIMING AND EMOTION.',
   'My formal introduction to coding was Java in 9th grade (2023), where dedicated coaching first revealed the logic and structure of modern programming. Two years of study laid a vital foundation, transforming a school subject into the spark for my passion.'],
  ['THE JOURNEY OF WEB DEVELOPMENT SHAPED MY UNDERSTANDING OF CREATIVITY - AS PROBLEM SOLVING AND INNOVATION.',
   'In 2025, I began learning Python and explored DSA and algorithms, but realized I was more drawn to creativity than pure problem solving. After discovering web development on YouTube, I picked up HTML and CSS and progressed quickly, building on my existing knowledge of Python and Java.'],
  ['THE WORLD OF CODE AND DESIGN - MY UNDERSTANDING OF CREATIVITY: LOGIC, STRUCTURE AND EXPRESSION.',
   "Within a month, I had built over four projects while learning JavaScript alongside, but I realized they were fairly common and lacked uniqueness. That's when I decided to focus on quality over quantity and planned two meaningful projects, this portfolio being one of them, with the other still in progress."],
  ['NEXT - LEARNING FULL STACK DEVELOPMENT',
   'The next step is mapping the full terrain, moving from the user-facing front end I know into the logic-driven back end: understanding how a click in a browser triggers a cascade of events across servers and databases.'],
];

export default function Journey() {
  useTitle('My Journey');
  const cometRef = useRef(null);

  // Comet physics: chases the pointer, orbits when close, can be dragged.
  useEffect(() => {
    const comet = cometRef.current;
    if (!comet || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
    let cometX = mouseX, cometY = mouseY;
    const maxVelocity = 4, orbitRadius = 60, orbitSpeed = 0.05;
    let angle = 0, dragging = false, frame = 0, raf = 0;

    const onMouse = (e) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onTouch = (e) => { mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY; };
    const startDrag = (e) => { dragging = true; comet.style.cursor = 'grabbing'; e.preventDefault(); };
    const endDrag = () => { dragging = false; comet.style.cursor = 'grab'; };

    function trail(x, y) {
      const t = document.createElement('div');
      t.className = 'comet-trail';
      t.style.left = x + 'px';
      t.style.top = y + 'px';
      document.body.appendChild(t);
      requestAnimationFrame(() => { t.style.opacity = '0'; t.style.transform = 'translate(-50%, -50%) scale(0)'; });
      setTimeout(() => t.remove(), 550);
    }

    function animate() {
      if (dragging) {
        cometX = mouseX; cometY = mouseY;
      } else {
        const dx = mouseX - cometX, dy = mouseY - cometY;
        const dist = Math.hypot(dx, dy);
        if (dist < orbitRadius + 5) {
          angle += orbitSpeed;
          cometX += (mouseX + Math.cos(angle) * orbitRadius - cometX) * 0.1;
          cometY += (mouseY + Math.sin(angle) * orbitRadius - cometY) * 0.1;
        } else {
          cometX += (dx / dist) * maxVelocity;
          cometY += (dy / dist) * maxVelocity;
          angle = Math.atan2(cometY - mouseY, cometX - mouseX);
        }
      }
      comet.style.left = cometX + 'px';
      comet.style.top = cometY + 'px';
      if (++frame % 3 === 0) trail(cometX, cometY);
      raf = requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);
    comet.addEventListener('mousedown', startDrag);
    comet.addEventListener('touchstart', startDrag, { passive: false });

    const start = setTimeout(() => {
      comet.style.display = 'block';
      setTimeout(() => { comet.style.opacity = '1'; }, 50);
      animate();
    }, 300);

    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseup', endDrag);
      window.removeEventListener('touchend', endDrag);
      comet.removeEventListener('mousedown', startDrag);
      comet.removeEventListener('touchstart', startDrag);
    };
  }, []);

  return (
    <>
      <div id="comet" ref={cometRef} aria-hidden="true" />
      <main className="journey">
        <div className="container">
          <h1 className="journey-title">
            <span className="heading">MY JOURNEY</span>
            A FRONT END DEVELOPER.
          </h1>
          <div className="intro-container">
            {INTRO.map(([title, text]) => (
              <div className="intro" key={title}><h2>{title}</h2><p>{text}</p></div>
            ))}
          </div>
          <div className="timeline">
            {TIMELINE.map(([heading, text]) => (
              <section className="timeline-item" key={heading}>
                <div className="timeline-content"><h2>{heading}</h2><p>{text}</p></div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
