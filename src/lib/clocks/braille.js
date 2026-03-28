export const name = 'Braille Clock';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();

    /* Braille patterns for digits 0-9 (Nemeth/Antoine numbers) */
    const braille = [
        '\u2834', /* 0: ⠴ */
        '\u2801', /* 1: ⠁ */
        '\u2803', /* 2: ⠃ */
        '\u2809', /* 3: ⠉ */
        '\u2819', /* 4: ⠙ */
        '\u2811', /* 5: ⠑ */
        '\u280B', /* 6: ⠋ */
        '\u281B', /* 7: ⠛ */
        '\u2813', /* 8: ⠓ */
        '\u280A', /* 9: ⠊ */
    ];

    const numberIndicator = '\u283C'; /* ⠼ */
    const colon = '\u2804';           /* ⠄ (dot 3) */

    function toBraille(n) {
        return n.toString().split('').map(d => braille[parseInt(d)]).join('');
    }

    const hStr = toBraille(h);
    const mStr = toBraille(m.toString().padStart(2, '0'));
    const brailleTime = numberIndicator + hStr + colon + mStr;

    /* Draw braille text on canvas since printers lack Unicode braille support */
    const cols = encoder.columns || 42;
    const fullW = cols * 12;
    const fontSize = Math.round(fullW / 5);
    const padding = Math.round(fontSize * 0.4);

    /* Measure text width to size canvas */
    const measure = new OffscreenCanvas(1, 1);
    const mctx = measure.getContext('2d');
    mctx.font = `${fontSize}px sans-serif`;
    const brailleWidth = mctx.measureText(brailleTime).width;

    const W = Math.ceil((brailleWidth + padding * 2) / 8) * 8;
    const H = Math.ceil((padding + fontSize + padding) / 8) * 8;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');

    /* White background */
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    /* Braille characters */
    ctx.font = `${fontSize}px sans-serif`;
    ctx.fillText(brailleTime, W / 2, padding);

    /* Send to encoder */
    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .text('Braille Time')
        .newline()
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
