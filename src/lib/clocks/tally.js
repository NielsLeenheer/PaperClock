export const name = 'Tally Marks';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();

    const cols = encoder.columns || 42;
    const fullW = cols * 12;
    const lineH = Math.round(fullW * 0.08);
    const strokeW = Math.round(lineH * 0.06);
    const tickGap = Math.round(lineH * 0.22);
    const groupGap = Math.round(lineH * 0.5);
    const padding = Math.round(lineH * 0.3);
    const dividerGap = Math.round(lineH * 0.6);
    const dividerLen = Math.round(fullW * 0.15);

    function rand(range) { return (Math.random() - 0.5) * range; }

    function measureTally(n) {
        if (n === 0) return tickGap;
        const groups = Math.floor(n / 5);
        const remainder = n % 5;
        let w = 0;
        if (groups > 0) w += groups * (4 * tickGap + strokeW) + (groups - 1) * groupGap;
        if (remainder > 0) {
            if (groups > 0) w += groupGap;
            w += (remainder - 1) * tickGap + strokeW;
        }
        return w;
    }

    const hW = measureTally(h);
    const mW = measureTally(m);
    const W = Math.ceil((Math.max(hW, mW) + padding * 2) / 8) * 8;
    const H = Math.ceil((padding + lineH + dividerGap + strokeW + dividerGap + lineH + padding) / 8) * 8;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    function drawTally(n, cx, y) {
        if (n === 0) {
            ctx.strokeStyle = 'black';
            ctx.lineWidth = strokeW;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx - tickGap, y + lineH / 2);
            ctx.lineTo(cx + tickGap, y + lineH / 2);
            ctx.stroke();
            return;
        }

        const totalW = measureTally(n);
        let x = cx - totalW / 2;

        ctx.strokeStyle = 'black';
        ctx.lineCap = 'round';
        ctx.lineWidth = strokeW;

        const groups = Math.floor(n / 5);
        const remainder = n % 5;
        const jitter = lineH * 0.12;
        const crossJitter = lineH * 0.18;

        for (let g = 0; g < groups; g++) {
            const gx = x;
            for (let i = 0; i < 4; i++) {
                const tx = gx + i * tickGap;
                ctx.beginPath();
                ctx.moveTo(tx + rand(jitter), y + rand(jitter));
                ctx.lineTo(tx + rand(jitter), y + lineH + rand(jitter));
                ctx.stroke();
            }
            ctx.beginPath();
            ctx.moveTo(gx - tickGap * 0.3 + rand(crossJitter), y + lineH * 0.85 + rand(crossJitter));
            ctx.lineTo(gx + 3 * tickGap + tickGap * 0.3 + rand(crossJitter), y + lineH * 0.15 + rand(crossJitter));
            ctx.stroke();

            x = gx + 3 * tickGap + strokeW + groupGap;
        }

        for (let i = 0; i < remainder; i++) {
            ctx.beginPath();
            ctx.moveTo(x + rand(jitter), y + rand(jitter));
            ctx.lineTo(x + rand(jitter), y + lineH + rand(jitter));
            ctx.stroke();
            x += tickGap;
        }
    }

    let y = padding;

    drawTally(h, W / 2, y);
    y += lineH + dividerGap;

    /* Divider line between hours and minutes */
    ctx.strokeStyle = 'black';
    ctx.lineWidth = strokeW;
    ctx.lineCap = 'round';
    const angle = (Math.random() - 0.5) * 0.15;
    const dx = Math.cos(angle) * dividerLen / 2;
    const dy = Math.sin(angle) * dividerLen / 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - dx, y - dy);
    ctx.lineTo(W / 2 + dx, y + dy);
    ctx.stroke();

    y += dividerGap;

    drawTally(m, W / 2, y);

    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
