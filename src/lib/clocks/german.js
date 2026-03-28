export const name = 'German Number';

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const s = date.getSeconds();

    const num = h * 10000 + m * 100 + s;
    const word = numberToGerman(num);

    encoder
        .align('center')
        .size(3)
        .text(word.toUpperCase())
        .size(1)
        .newline();

    return encoder;
}

function numberToGerman(n) {
    if (n === 0) return 'null';

    const ones = ['', 'ein', 'zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun'];
    const teens = ['zehn', 'elf', 'zwoelf', 'dreizehn', 'vierzehn', 'fuenfzehn',
                   'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
    const tens = ['', 'zehn', 'zwanzig', 'dreissig', 'vierzig', 'fuenfzig',
                  'sechzig', 'siebzig', 'achtzig', 'neunzig'];

    function twoDigit(n) {
        if (n === 0) return '';
        if (n < 10) return ones[n];
        if (n < 20) return teens[n - 10];
        const t = Math.floor(n / 10);
        const o = n % 10;
        if (o === 0) return tens[t];
        if (o === 1) return 'einund' + tens[t];
        return ones[o] + 'und' + tens[t];
    }

    if (n < 100) return twoDigit(n);

    if (n < 1000) {
        const h = Math.floor(n / 100);
        const rest = n % 100;
        return ones[h] + 'hundert' + twoDigit(rest);
    }

    if (n < 1000000) {
        const t = Math.floor(n / 1000);
        const rest = n % 1000;
        let prefix;
        if (t === 1) {
            prefix = 'eintausend';
        } else if (t < 100) {
            prefix = twoDigit(t) + 'tausend';
        } else {
            const th = Math.floor(t / 100);
            const trest = t % 100;
            prefix = ones[th] + 'hundert' + twoDigit(trest) + 'tausend';
        }

        if (rest === 0) return prefix;
        if (rest < 100) return prefix + twoDigit(rest);
        const rh = Math.floor(rest / 100);
        const rrest = rest % 100;
        return prefix + ones[rh] + 'hundert' + twoDigit(rrest);
    }

    return n.toString();
}
