import { composeText } from './digits.js';

export const name = 'ASCII Art';

export default function(encoder, date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;

    const grid = composeText(timeStr);
    const columns = encoder.columns || 48;

    encoder.newline();

    for (const row of grid) {
        const line = row.map(p => p ? '#' : ' ').join('');
        const pad = Math.max(0, Math.floor((columns - line.length) / 2));
        const full = ' '.repeat(pad) + line;
        const bytes = new Uint8Array(full.length);
        for (let i = 0; i < full.length; i++) bytes[i] = full.charCodeAt(i);
        encoder.raw(bytes);
        encoder.newline();
    }

    encoder.newline();

    return encoder;
}
