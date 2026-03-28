export const name = 'Fuzzy Clock';

export default function(encoder, date) {
    let h = date.getHours();
    const m = date.getMinutes();

    const hours = [
        'twelve', 'one', 'two', 'three', 'four', 'five',
        'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    ];

    let text;

    if (m <= 2) {
        text = `${hours[h % 12]} o'clock`;
    } else if (m <= 7) {
        text = `just gone ${hours[h % 12]}`;
    } else if (m <= 12) {
        text = `ten past ${hours[h % 12]}`;
    } else if (m <= 17) {
        text = `quarter past ${hours[h % 12]}`;
    } else if (m <= 22) {
        text = `twenty past ${hours[h % 12]}`;
    } else if (m <= 27) {
        text = `twenty-five past ${hours[h % 12]}`;
    } else if (m <= 32) {
        text = `half past ${hours[h % 12]}`;
    } else if (m <= 37) {
        text = `twenty-five to ${hours[(h % 12) + 1]}`;
    } else if (m <= 42) {
        text = `twenty to ${hours[(h % 12) + 1]}`;
    } else if (m <= 47) {
        text = `quarter to ${hours[(h % 12) + 1]}`;
    } else if (m <= 52) {
        text = `ten to ${hours[(h % 12) + 1]}`;
    } else if (m <= 57) {
        text = `almost ${hours[(h % 12) + 1]}`;
    } else {
        text = `${hours[(h % 12) + 1]} o'clock`;
    }

    const line = '-'.repeat(32);

    encoder
        .align('center')
        .newline()
        .text(line)
        .newline()
        .newline()
        .size(2, 2)
        .text(text)
        .size(1, 1)
        .newline()
        .newline()
        .text(line)
        .newline();

    return encoder;
}
