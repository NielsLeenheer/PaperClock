export const name = 'Time in Words';

const ONES = [
    '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
    'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
    'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen',
    'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three',
    'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven',
    'twenty-eight', 'twenty-nine', 'thirty',
];

const HOURS = [
    'twelve', 'one', 'two', 'three', 'four', 'five',
    'six', 'seven', 'eight', 'nine', 'ten', 'eleven',
];

function getPeriod(hours) {
    if (hours < 6) return 'at night';
    if (hours < 12) return 'in the morning';
    if (hours < 17) return 'in the afternoon';
    if (hours < 21) return 'in the evening';
    return 'at night';
}

export default function(encoder, date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const h12 = hours % 12;
    const period = getPeriod(hours);

    let line1, line2;

    if (minutes === 0) {
        line1 = `${HOURS[h12]}`;
        line2 = `o'clock`;
    } else if (minutes === 15) {
        line1 = 'quarter past';
        line2 = HOURS[h12];
    } else if (minutes === 30) {
        line1 = 'half past';
        line2 = HOURS[h12];
    } else if (minutes === 45) {
        line1 = 'quarter to';
        line2 = HOURS[(h12 + 1) % 12];
    } else if (minutes <= 30) {
        line1 = `${ONES[minutes]} past`;
        line2 = HOURS[h12];
    } else {
        line1 = `${ONES[60 - minutes]} to`;
        line2 = HOURS[(h12 + 1) % 12];
    }

    encoder
        .align('center')
        .newline()
        .newline()
        .italic(true)
        .text('It is')
        .newline()
        .newline()
        .italic(false)
        .bold(true)
        .size(2, 2)
        .text(line1)
        .newline()
        .text(line2)
        .size(1, 1)
        .bold(false)
        .newline()
        .newline()
        .italic(true)
        .text(period)
        .italic(false)
        .newline()
        .newline();

    return encoder;
}
