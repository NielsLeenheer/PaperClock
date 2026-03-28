export const name = 'Roman Numerals';

function toRoman(num) {
    if (num === 0) return 'N';
    const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
    let result = '';
    for (let i = 0; i < vals.length; i++) {
        while (num >= vals[i]) {
            result += syms[i];
            num -= vals[i];
        }
    }
    return result;
}

export default function(encoder, date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();

    const h12 = hours % 12 || 12;
    const romanH = toRoman(h12);
    const romanM = toRoman(minutes);
    const romanTime = `${romanH} : ${romanM}`;

    const period = hours < 12 ? 'AM' : 'PM';
    const digitalTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;

    const line = '~'.repeat(30);

    encoder
        .align('center')
        .newline()
        .text(line)
        .newline()
        .newline()
        .text('TEMPUS FUGIT')
        .newline()
        .newline()
        .bold(true)
        .size(2, 2)
        .text(romanTime)
        .size(1, 1)
        .bold(false)
        .newline()
        .newline()
        .text(line)
        .newline();

    return encoder;
}
