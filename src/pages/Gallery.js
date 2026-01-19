import React, { useEffect, useRef } from 'react';
import one from '../assets/test/1.webp';
import two from '../assets/test/2.webp';
import three from '../assets/test/3.webp';
import four from '../assets/test/4.webp';
import five from '../assets/test/5.webp';
import six from '../assets/test/6.webp';
import seven from '../assets/test/7.webp';
import eight from '../assets/test/8.webp';
import nine from '../assets/test/9.webp';
import ten from '../assets/test/10.webp';
import one_two from '../assets/test/11.webp';
import one_three from '../assets/test/12.webp';


const images = [one, two, three, four, five, six, seven, eight, nine, ten, one_two, one_three ];

const Gallery = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let bubbles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Bubble {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 15 + 5;
        this.speed = Math.random() * 2 + 1;
        this.color = `hsla(210, 100%, 70%, ${Math.random() * 0.3 + 0.1})`;
        this.wobble = 0;
        this.wobbleSpeed = Math.random() * 0.05;
      }

      update() {
        this.y -= this.speed;
        this.wobble += this.wobbleSpeed;
        this.x += Math.sin(this.wobble) * 2;

        if (this.y < -this.size) {
          this.y = canvas.height + this.size;
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size
        );
        gradient.addColorStop(0, `hsla(210, 100%, 80%, ${Math.random() * 0.2 + 0.1})`);
        gradient.addColorStop(1, this.color);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.arc(this.x - this.size * 0.3, this.y - this.size * 0.3, this.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < 50; i++) {
      bubbles.push(new Bubble());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.03)';
      for (let i = 0; i < canvas.width; i += 50) {
        const amplitude = 20;
        const frequency = 0.02;
        const y = Math.sin(i * frequency + Date.now() * 0.001) * amplitude;
        ctx.fillRect(i, canvas.height / 2 + y, 25, canvas.height);
      }
      bubbles.forEach(bubble => {
        bubble.update();
        bubble.draw();
      });
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-blue-50 font-montserrat pt-28 relative">
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      <section className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-16 text-blue-600">
            Transformation Gallery
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {images.map((src, index) => (
              <div key={index} className="group overflow-hidden rounded-3xl  border border-blue-100 shadow-xl hover:shadow-blue-200 transform transition-all duration-500 hover:scale-105">
                <div className="relative w-full h-72">
                  <img
                    src={src}
                    alt={`Gallery Image ${index + 1}`}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-110 rounded-3xl"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-800/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white rounded-b-3xl">
                    <p className="text-center text-sm font-medium">Before / After</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
