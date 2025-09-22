// lib2.js
// Utilidades para dibujar sobre un elemento canvas

(function (global) {
    'use strict';

    function setupCanvasDrawing(target) {
        const canvas = typeof target === 'string' ? document.getElementById(target) : target;

        if (!canvas) {
            throw new Error('Canvas no encontrado.');
        }

        const ctx = canvas.getContext('2d');
        let drawing = false;
        let lastX = 0;
        let lastY = 0;

        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#2196F3';

        function startDrawing(event) {
            drawing = true;
            [lastX, lastY] = [event.offsetX, event.offsetY];
        }

        function draw(event) {
            if (!drawing) {
                return;
            }

            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(event.offsetX, event.offsetY);
            ctx.stroke();

            [lastX, lastY] = [event.offsetX, event.offsetY];
        }

        function stopDrawing() {
            drawing = false;
        }

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);

        canvas.addEventListener('touchstart', (event) => {
            event.preventDefault();
            const touch = event.touches[0];
            const rect = canvas.getBoundingClientRect();
            startDrawing({
                offsetX: touch.clientX - rect.left,
                offsetY: touch.clientY - rect.top
            });
        });

        canvas.addEventListener('touchmove', (event) => {
            event.preventDefault();
            const touch = event.touches[0];
            const rect = canvas.getBoundingClientRect();
            draw({
                offsetX: touch.clientX - rect.left,
                offsetY: touch.clientY - rect.top
            });
        });

        canvas.addEventListener('touchend', () => {
            stopDrawing();
        });
    }

    global.setupCanvasDrawing = setupCanvasDrawing;
})(window);
