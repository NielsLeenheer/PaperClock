export const name = 'Degrees';

export default function(encoder, date) {
    const hours = date.getHours() % 12;
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const hourDeg = Math.round((hours + minutes / 60) * 30);
    const minDeg = Math.round(minutes * 6);
    const secDeg = Math.round(seconds * 6);

    const columns = encoder.columns || 42;
    const labelW = 14;  /* "SECOND" = 6 chars × 2 */
    const valueW = columns - labelW - 2;  /* remaining, minus margin */

    encoder
        .newline()
        .align('center')
        .bold(true)
        .text('DEGREES')
        .bold(false)
        .newline()
        .newline()
        .table(
            [
                { width: labelW, align: 'left', marginRight: 2 },
                { width: valueW, align: 'right' },
            ],
            [
                [
                    (e) => e.size(2, 2).text('HOUR').size(1, 1),
                    (e) => e.size(2, 2).text(`${hourDeg}\xB0`).size(1, 1),
                ],
                [
                    (e) => e.size(2, 2).text('MINUTE').size(1, 1),
                    (e) => e.size(2, 2).text(`${minDeg}\xB0`).size(1, 1),
                ],
                [
                    (e) => e.size(2, 2).text('SECOND').size(1, 1),
                    (e) => e.size(2, 2).text(`${secDeg}\xB0`).size(1, 1),
                ],
            ]
        )
        .newline();

    return encoder;
}
