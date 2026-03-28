export const name = 'Big Digits';

export default function(encoder, date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    encoder
        .align('center')
        .newline()
        .size(4, 4)
        .text(`${hours}:${minutes}`)
        .size(1, 1)
        .newline()
        .newline();

    return encoder;
}
