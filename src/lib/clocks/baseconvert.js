export const name = 'Base Converter';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();

    const num = h * 10000 + m * 100 + s;
    const timeStr = h.toString().padStart(2, '0') + ':' +
                    m.toString().padStart(2, '0') + ':' +
                    s.toString().padStart(2, '0');

    encoder
        .align('left')
        .table(
            [
                { width: 12, align: 'right' },
                { width: 1, align: 'left' },
                { width: 29, align: 'left' },
            ],
            [
                ['DEC', ' ', num.toString()],
                ['BIN', ' ', num.toString(2)],
                ['OCT', ' ', num.toString(8)],
                ['HEX', ' ', num.toString(16).toUpperCase()],
                ['BASE36', ' ', num.toString(36).toUpperCase()],
            ]
        )
        .newline();

    return encoder;
}
