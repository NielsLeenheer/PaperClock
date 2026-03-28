export const name = 'Doodle';

export default function(encoder) {
    const cols = encoder.columns || 42;
    const fullW = cols * 12;
    const size = Math.floor(fullW * 0.7 / 8) * 8;
    const W = size;
    const H = size;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'black';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2;

    const margin = W * 0.1;
    const area = W - margin * 2;

    function rx() { return margin + Math.random() * area; }
    function ry() { return margin + Math.random() * area; }

    /* Draw 1-3 random strokes */
    const strokes = 1 + Math.floor(Math.random() * 3);

    for (let s = 0; s < strokes; s++) {
        ctx.beginPath();

        const points = 2 + Math.floor(Math.random() * 3);
        ctx.moveTo(rx(), ry());

        for (let p = 0; p < points; p++) {
            const type = Math.random();
            if (type < 0.5) {
                ctx.quadraticCurveTo(rx(), ry(), rx(), ry());
            } else {
                ctx.bezierCurveTo(rx(), ry(), rx(), ry(), rx(), ry());
            }
        }

        ctx.stroke();
    }

    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
