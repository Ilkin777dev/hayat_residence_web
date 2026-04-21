'use client';
import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import styles from './PropertyCarousel.module.css';

const images = [
  '/images/carousel/image_1.png', // Пути к твоим картинкам
  '/images/carousel/image_2.png',
  '/images/carousel/image_3.png'
];

export default function PropertyCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <div className={styles.container}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container_flex}>
          {images.map((src, index) => (
            <div className={styles.slide} key={index}>
              <Image 
                src={src} 
                alt="Property" 
                fill 
                className="object-cover" 
              />
            </div>
          ))}
        </div>

        {/* Стрелки */}
        <button className={`${styles.navButton} ${styles.prev}`} onClick={scrollPrev}>
           {/* Можно вставить SVG стрелки влево */}
           ‹
        </button>
        <button className={`${styles.navButton} ${styles.next}`} onClick={scrollNext}>
           {/* Можно вставить SVG стрелки вправо */}
           ›
        </button>
      </div>

      {/* Точки */}
      <div className={styles.dotsContainer}>
        {images.map((_, index) => (
          <div
            key={index}
            className={`${styles.dot} ${index === selectedIndex ? styles.dotActive : ''}`}
          />
        ))}
      </div>
    </div>
  );
}