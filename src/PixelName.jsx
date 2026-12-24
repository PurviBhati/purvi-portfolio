import { useEffect, useRef } from "react";

export default function PixelName() {
    const titleRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const title = titleRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const PAD = 100; // room for pixels to fly
        const mouse = { x: -999, y: -999 };
        let dots = [];
        let frame;
        let stopped = false;
        let resetTimer;

        const build = () => {
            const w = title.offsetWidth + PAD * 2;
            const h = title.offsetHeight + PAD * 2;
            const dpr = window.devicePixelRatio || 1;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Draw the name off screen, then turn its pixels into dots
            const temp = document.createElement("canvas");
            temp.width = w;
            temp.height = h;
            const t = temp.getContext("2d", { willReadFrequently: true });
            const style = getComputedStyle(title);
            t.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
            t.letterSpacing = style.letterSpacing;
            t.textAlign = "center";
            t.textBaseline = "middle";

            const line = title.offsetHeight / 2;
            t.fillText("PURVI", w / 2, PAD + line * 0.5);
            t.fillText("BHATIA", w / 2, PAD + line * 1.5);

            const data = t.getImageData(0, 0, w, h).data;
            dots = [];
            for (let y = 0; y < h; y += 3) {
                for (let x = 0; x < w; x += 3) {
                    if (data[(y * w + x) * 4 + 3] > 128) {
                        dots.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0 });
                    }
                }
            }
            title.style.color = "transparent";
            title.style.textShadow = "none";
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const d of dots) {
                const dx = d.x - mouse.x;
                const dy = d.y - mouse.y;
                const dist = Math.hypot(dx, dy) || 1;

                if (dist < 80) {
                    const force = (80 - dist) / 80;
                    // push away + swirl + random float
                    d.vx += ((dx - dy * 0.8) / dist) * force * 2 + (Math.random() - 0.5);
                    d.vy += ((dy + dx * 0.8) / dist) * force * 2 + (Math.random() - 0.5);
                }

                d.vx = (d.vx + (d.homeX - d.x) * 0.012) * 0.92;
                d.vy = (d.vy + (d.homeY - d.y) * 0.012) * 0.92;
                d.x += d.vx;
                d.y += d.vy;

                const moved = Math.abs(d.x - d.homeX) + Math.abs(d.y - d.homeY) > 2;
                ctx.fillStyle = moved ? "#00ff66" : "#eafff0";
                ctx.fillRect(d.x, d.y, 3.2, 3.2);
            }
            frame = requestAnimationFrame(animate);
        };

        const move = (e) => {
            window.clearTimeout(resetTimer);
            const box = canvas.getBoundingClientRect();
            mouse.x = e.clientX - box.left;
            mouse.y = e.clientY - box.top;
        };
        const leave = () => {
            mouse.x = mouse.y = -999;
        };
        const release = () => {
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(leave, 350);
        };

        document.fonts.ready.then(() => {
            if (stopped) return;
            build();
            animate();
            window.addEventListener("resize", build);
        });
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerdown", move);
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);

        return () => {
            stopped = true;
            cancelAnimationFrame(frame);
            window.clearTimeout(resetTimer);
            window.removeEventListener("resize", build);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerdown", move);
            window.removeEventListener("pointerup", release);
            window.removeEventListener("pointercancel", release);
        };
    }, []);

    return (
        <div className="pixel-name">
            <h1 ref={titleRef}>PURVI<br />BHATIA</h1>
            <canvas ref={canvasRef} aria-hidden="true" />
        </div>
    );
}