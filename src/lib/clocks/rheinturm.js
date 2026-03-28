export const name = 'Rheinturm';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();

    /*
     * SVG viewBox: 219.69 x 1052.4
     * Scale to fit printer width, height = multiple of 8.
     */
    const cols = encoder.columns || 42;
    const W = Math.round(cols * 12 / 3 / 8) * 8;
    const svgW = 219.69;
    const svgH = 1052.4;
    const sx = W / svgW;
    const H = Math.ceil(svgH * sx / 8) * 8;
    const sy = H / svgH;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');

    /* White background */
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    /* Draw tower silhouette from real SVG paths */
    ctx.save();
    ctx.scale(sx, sy);
    ctx.fillStyle = 'black';

    const body = new Path2D(
        'M76.546 995.299c24.539 11.986 49.863 11.333 75.977 0' +
        'L128.03 439.693l60.114-116.17c2.609-10.378-106.007-28.387-153.626.325' +
        'l62.063 115.844z'
    );
    const pod = new Path2D(
        'M58.779 310.13c30.725-10.844 78.889-6.933 110.386-.12' +
        ' 11.932-8.832 15.13-20.26 13.25-22.595' +
        '-37.953-19.006-94.08-19.254-138.632-.209' +
        '-1.324 2.916 3.239 18.388 14.997 22.925z'
    );
    const antenna = new Path2D(
        'M64.193 274.799c28.83-5.648 67.47-8.026 94.822 0' +
        ' 5.978-7.42 5.079-14.442 4.457-18.913' +
        '-14.696-7.566-20.566-9.457-38.264-12.411' +
        'l-5.747-74.77-3.85-15.986-1.388-87.286' +
        'c-1.955-1.924-3.993-3.235-6.68.257' +
        'l.279 87.028-4.176 15.986-4.06 74.77' +
        'c-15.57 2.477-29.75 7.7-41.024 12.826' +
        '-.796 3.813-.37 11.948 5.63 18.498z'
    );

    ctx.fill(body);
    ctx.fill(pod);
    ctx.fill(antenna);
    ctx.restore();

    /*
     * Lamps on the shaft. In SVG coords the shaft runs from
     * ~y=460 (below pod) to ~y=950 (above base flare).
     * Shaft center ≈ x=113.
     * Shaft width at top: 128.03 - 96.58 = 31.45
     */
    const groups = [
        { max: 2, value: Math.floor(h / 10) },
        { max: 9, value: h % 10 },
        { max: 5, value: Math.floor(m / 10) },
        { max: 9, value: m % 10 },
        { max: 5, value: Math.floor(s / 10) },
        { max: 9, value: s % 10 },
    ];

    const lampTopSvg = 460;
    const lampBotSvg = 950;
    const lampCxSvg = 113;

    const lampTop = lampTopSvg * sy;
    const lampBot = lampBotSvg * sy;
    const lampCx = lampCxSvg * sx;

    const totalLamps = groups.reduce((sum, g) => sum + g.max, 0);
    const gapGroups = groups.length - 1;
    const totalSlots = totalLamps + gapGroups * 2;
    const lampSpacing = (lampBot - lampTop) / (totalSlots - 1);
    const lampR = Math.min(lampSpacing * 0.38, 12 * sx);

    /* Draw lamps bottom-to-top (seconds ones at bottom, hours tens at top) */
    let y = lampBot;

    for (let g = groups.length - 1; g >= 0; g--) {
        const group = groups[g];
        for (let i = 1; i <= group.max; i++) {
            const lit = i <= group.value;

            ctx.beginPath();
            ctx.arc(lampCx, y, lampR, 0, Math.PI * 2);

            if (lit) {
                ctx.fillStyle = 'white';
                ctx.fill();
            } else {
                ctx.fillStyle = '#808080';
                ctx.fill();
            }

            y -= lampSpacing;
        }

        if (g > 0) {
            y -= lampSpacing * 2;
        }
    }

    /* Send to encoder */
    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .newline()
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
