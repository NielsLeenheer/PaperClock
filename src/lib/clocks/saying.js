export const name = 'Time Saying';

const sayings = [
    'Time flies over us, but leaves its shadow behind.',
    'The two most powerful warriors are patience and time.',
    'Time is what we want most, but what we use worst.',
    'Lost time is never found again.',
    'Time is the longest distance between two places.',
    'The trouble is, you think you have time.',
    'Time you enjoy wasting is not wasted time.',
    'They always say time changes things, but you actually have to change them yourself.',
    'Time is a created thing. To say I do not have time is to say I do not want to.',
    'The only reason for time is so that everything does not happen at once.',
    'Time moves slowly, but passes quickly.',
    'Forever is composed of nows.',
];

let lastIndex = -1;

export default function(encoder) {
    let index;
    do {
        index = Math.floor(Math.random() * sayings.length);
    } while (index === lastIndex && sayings.length > 1);
    lastIndex = index;

    encoder
        .align('center')
        .newline()
        .size(2)
        .text(sayings[index])
        .size(1)
        .newline();

    return encoder;
}
