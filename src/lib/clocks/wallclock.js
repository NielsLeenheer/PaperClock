export const name = 'Wall Clock';

export default function(encoder, date) {
    const hours = date.getHours() % 12;
    const minutes = date.getMinutes();

    /* Size based on printer columns (approx 12px per column for 203dpi) */
    const cols = encoder.columns || 42;
    const size = cols * 12;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 4;

    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext('2d');

    /* White background */
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, size, size);

    /* Hour markers */
    ctx.strokeStyle = 'black';
    ctx.fillStyle = 'black';

    for (let i = 1; i <= 12; i++) {
        const angle = (i * 30 - 90) * Math.PI / 180;

        /* Tick marks */
        const outerR = r - 2;
        const innerR = r - size / 16;
        ctx.lineWidth = Math.max(2, size / 120);
        ctx.beginPath();
        ctx.moveTo(cx + outerR * Math.cos(angle), cy + outerR * Math.sin(angle));
        ctx.lineTo(cx + innerR * Math.cos(angle), cy + innerR * Math.sin(angle));
        ctx.stroke();
    }

    /* Hour hand */
    const hourAngle = ((hours + minutes / 60) * 30 - 90) * Math.PI / 180;
    ctx.lineWidth = Math.max(3, size / 50);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * 0.5 * Math.cos(hourAngle), cy + r * 0.5 * Math.sin(hourAngle));
    ctx.stroke();

    /* Minute hand */
    const minAngle = (minutes * 6 - 90) * Math.PI / 180;
    ctx.lineWidth = Math.max(2, size / 80);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * 0.75 * Math.cos(minAngle), cy + r * 0.75 * Math.sin(minAngle));
    ctx.stroke();

    /* Center dot */
    ctx.beginPath();
    ctx.arc(cx, cy, size / 40, 0, Math.PI * 2);
    ctx.fill();

    /* Send to encoder */
    const imageData = ctx.getImageData(0, 0, size, size);
    encoder
        .newline()
        .image(imageData, size, size, 'atkinson')
        .newline();

    return encoder;
}
