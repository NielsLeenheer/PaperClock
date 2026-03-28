export const name = 'Simple Text';

export default function(encoder, date) {
    const timeStr = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });

    const dateStr = date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const line = '='.repeat(32);

    encoder
        .align('center')
        .newline()
        .text(line)
        .newline()
        .newline()
        .bold(true)
        .size(2, 2)
        .text(timeStr)
        .size(1, 1)
        .bold(false)
        .newline()
        .newline()
        .text(dateStr)
        .newline()
        .newline()
        .text(line)
        .newline();

    return encoder;
}
