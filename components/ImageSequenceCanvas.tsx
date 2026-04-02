'use client';

import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const FRAME_COUNT = 240;
const IMAGE_FOLDER = '/headphone-sequence';
const FILENAME_PREFIX = 'ezgif-frame-';

export default function ImageSequenceCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const { scrollYProgress } = useScroll();

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const promise = new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    const formattedIndex = i.toString().padStart(3, '0');
                    img.src = `${IMAGE_FOLDER}/${FILENAME_PREFIX}${formattedIndex}.jpg`;
                    img.onload = () => {
                        loadedImages[i - 1] = img;
                        resolve();
                    };
                    img.onerror = () => {
                        console.warn(`Failed to load image ${i}`);
                        resolve(); // resolve anyway to avoid hanging
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            // Draw first frame
            if (canvasRef.current && loadedImages[0]) {
                drawFrame(0, loadedImages);
            }
        };

        loadImages();
    }, []);

    const drawFrame = (index: number, imgs: HTMLImageElement[]) => {
        const canvas = canvasRef.current;
        if (!canvas || !imgs[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = imgs[index];

        // Calculate aspect ratio to cover
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw background to ensure no gaps (though images should be opaque)
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Redraw current frame
                const currentScroll = scrollYProgress.get();
                const frameIndex = Math.min(
                    FRAME_COUNT - 1,
                    Math.floor(currentScroll * (FRAME_COUNT - 1))
                );
                if (images.length > 0) {
                    drawFrame(frameIndex, images);
                }
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, [images, scrollYProgress]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (images.length === 0) return;

        // Map scroll progress (0-1) to frame index (0-FRAME_COUNT-1)
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * (FRAME_COUNT - 1))
        );

        requestAnimationFrame(() => drawFrame(frameIndex, images));
    });

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-screen object-cover z-0 bg-[#050505]"
        />
    );
}
