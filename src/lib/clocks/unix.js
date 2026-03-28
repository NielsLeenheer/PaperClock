export const name = 'Unix Time';

export default function(encoder, date) {
    const timestamp = Math.floor(date.getTime() / 1000).toString();

    const line = '~'.repeat(32);

    encoder
        .align('center')
        .newline()
        .text(line)
        .newline()
        .newline()
        .text('SECONDS SINCE EPOCH')
        .newline()
        .newline()
        .bold(true)
        .size(2, 2)
        .text(timestamp)
        .size(1, 1)
        .bold(false)
        .newline()
        .newline()
        .text(line)
        .newline();

    return encoder;
}
