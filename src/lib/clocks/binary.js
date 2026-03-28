export const name = 'Binary Clock';

export default function(encoder, date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const line = '-'.repeat(28);

    function toBinaryRow(label, value, bits) {
        const binary = value.toString(2).padStart(bits, '0');
        const display = binary.split('').join(' ');
        return `  ${label}   ${display}`;
    }

    function raw(str) {
        const bytes = new Uint8Array(str.length);
        for (let i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i);
        encoder.raw(bytes);
    }

    /* Build all content lines, right-pad to same width, then center the block */
    const contentLines = [
        line,
        '',
        '        3 1',
        '        2 6 8 4 2 1',
        '',
        toBinaryRow('HR ', hours, 6),
        toBinaryRow('MIN', minutes, 6),
        toBinaryRow('SEC', seconds, 6),
        '',
        line,
    ];

    const maxLen = Math.max(...contentLines.map(l => l.length));
    const columns = encoder.columns || 48;
    const offset = Math.max(0, Math.floor((columns - maxLen) / 2));

    encoder.newline();
    for (const cl of contentLines) {
        if (cl === '') {
            encoder.newline();
        } else {
            const extra = cl === line ? 0 : 4;
            raw(' '.repeat(offset + extra) + cl.padEnd(maxLen));
            encoder.newline();
        }
    }

    return encoder;
}
