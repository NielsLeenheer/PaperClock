export const name = 'Arc Clock';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();

    const cols = encoder.columns || 42;
    const fullSize = cols * 12;
    const size = Math.floor(fullSize * 0.6 / 8) * 8;
    const W = size;
    const H = size;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.min(cx, cy) - 10;
    const trackWidth = Math.round(maxR * 0.08);
    const gap = Math.round(maxR * 0.10);

    /* Radii: outer = hours 12+, middle = hours 0-12, inner = minutes */
    const outerR = maxR;
    const middleR = outerR - trackWidth - gap;
    const innerR = middleR - trackWidth - gap;

    const startAngle = -Math.PI / 2; /* 12 o'clock */

    /* Fractions */
    const isPM = h >= 12;
    const h12 = h % 12;
    const outerFrac = isPM ? (h12 / 12) : 0;
    const middleFrac = isPM ? 1 : (h12 / 12);
    const innerFrac = m / 60;

    function drawArc(radius, fraction, arcColor) {
        if (fraction > 0) {
            const endAngle = startAngle + fraction * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, startAngle, endAngle);
            ctx.strokeStyle = arcColor;
            ctx.lineWidth = trackWidth;
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    }

    drawArc(outerR, outerFrac, '#404040');
    drawArc(middleR, middleFrac, '#606060');
    drawArc(innerR, innerFrac, '#808080');

    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
