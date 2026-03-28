export const name = 'Mega Blocks';

export default function(encoder, date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    encoder
        .align('center')
        .newline()
        .size(8, 8)
        .text(hours)
        .newline()
        .text(minutes)
        .size(1, 1)
        .newline()
        .newline();

    return encoder;
}
