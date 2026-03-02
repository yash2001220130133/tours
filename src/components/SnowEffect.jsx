// import React, { useEffect, useRef } from 'react';

// const SnowEffect = () => {
//     const canvasRef = useRef(null);

//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (!canvas) return;

//         const ctx = canvas.getContext('2d');
//         let animationFrameId;
//         let particles = [];

//         const initParticles = () => {
//             particles = [];
//             const particleCount = 150;
//             for (let i = 0; i < particleCount; i++) {
//                 particles.push({
//                     x: Math.random() * window.innerWidth,
//                     y: Math.random() * window.innerHeight,
//                     opacity: Math.random() * 0.5 + 0.3,
//                     speedX: Math.random() * 1 - 0.5,
//                     speedY: Math.random() * 2 + 0.5,
//                     radius: Math.random() * 3 + 1,
//                 });
//             }
//         };

//         const resize = () => {
//             canvas.width = window.innerWidth;
//             canvas.height = window.innerHeight;
//             initParticles();
//         };

//         window.addEventListener('resize', resize);
//         resize();

//         const draw = () => {
//             ctx.clearRect(0, 0, canvas.width, canvas.height);

//             particles.forEach(p => {
//                 ctx.beginPath();
//                 ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
//                 ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
//                 ctx.fill();
//             });

//             update();
//             animationFrameId = requestAnimationFrame(draw);
//         };

//         const update = () => {
//             particles.forEach(p => {
//                 p.y += p.speedY;
//                 p.x += p.speedX;

//                 if (p.y > canvas.height) {
//                     p.y = -10;
//                     p.x = Math.random() * canvas.width;
//                 }
//             });
//         };

//         draw();

//         return () => {
//             window.removeEventListener('resize', resize);
//             cancelAnimationFrame(animationFrameId);
//         };
//     }, []);

//     return (
//         <canvas
//             ref={canvasRef}
//             style={{
//                 position: 'fixed',
//                 top: 0,
//                 left: 0,
//                 width: '100vw',
//                 height: '100vh',
//                 pointerEvents: 'none',
//                 zIndex: 9999
//             }}
//         />
//     );
// };

// export default SnowEffect;



import React from 'react'

const SnowEffect = () => {
  return (
    <div></div>
  )
}

export default SnowEffect