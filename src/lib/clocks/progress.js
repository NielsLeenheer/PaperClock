export const name = 'Progress Bar';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const totalMinutes = h * 60 + m;
    const pct = totalMinutes / 1440;

    const columns = encoder.columns || 48;
    const barWidth = columns - 2; /* leave room for [ and ] */
    const filled = Math.round(pct * barWidth);
    const empty = barWidth - filled;
    const bar = '[' + '='.repeat(filled) + ' '.repeat(empty) + ']';

    const pctStr = (pct * 100).toFixed(1) + '%';
    const elapsed = `${h}h ${m}m`;
    const remaining = `${23 - h}h ${60 - m}m`;

    function raw(str) {
        const bytes = new Uint8Array(str.length);
        for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i);
        encoder.raw(bytes);
    }

    encoder.align('center');
    encoder.newline();
    encoder.bold(true).text('DAY PROGRESS').bold(false).newline();
    encoder.newline();

    raw(bar);
    encoder.newline();
    encoder.newline();

    encoder.size(2, 2).text(pctStr).size(1, 1).newline();
    encoder.newline();
    encoder.text(`${elapsed} elapsed`).newline();
    encoder.text(`${remaining} left`).newline();
    encoder.newline();

    return encoder;
}
