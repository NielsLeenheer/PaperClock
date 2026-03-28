import { composeText, rotateCW, scaleGrid } from './digits.js';

export const name = 'Sideways';

export default function(encoder, date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;

    /* Compose digit grid, rotate CW so paper turned CCW (left edge up) reads correctly */
    const composed = composeText(timeStr);
    const rotated = rotateCW(composed);

    const columns = encoder.columns || 48;
    const scaleX = Math.floor(columns / rotated[0].length);
    const scaleY = Math.max(2, Math.round(scaleX * 0.6));

    const scaled = scaleGrid(rotated, scaleX, scaleY);

    /* Render each row as # and space characters, using raw to preserve leading spaces */
    for (const row of scaled) {
        const line = row.map(p => p ? '#' : ' ').join('');
        const bytes = new Uint8Array(line.length);
        for (let i = 0; i < line.length; i++) bytes[i] = line.charCodeAt(i);
        encoder.raw(bytes);
        encoder.newline();
    }

    return encoder;
}
