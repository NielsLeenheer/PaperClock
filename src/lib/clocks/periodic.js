export const name = 'Periodic Table';

/* Elements 1–59 indexed by atomic number */
const elements = [
    null,
    { symbol: 'H',  category: 'nonmetal' },
    { symbol: 'He', category: 'noble' },
    { symbol: 'Li', category: 'alkali' },
    { symbol: 'Be', category: 'alkaline' },
    { symbol: 'B',  category: 'metalloid' },
    { symbol: 'C',  category: 'nonmetal' },
    { symbol: 'N',  category: 'nonmetal' },
    { symbol: 'O',  category: 'nonmetal' },
    { symbol: 'F',  category: 'halogen' },
    { symbol: 'Ne', category: 'noble' },
    { symbol: 'Na', category: 'alkali' },
    { symbol: 'Mg', category: 'alkaline' },
    { symbol: 'Al', category: 'post-transition' },
    { symbol: 'Si', category: 'metalloid' },
    { symbol: 'P',  category: 'nonmetal' },
    { symbol: 'S',  category: 'nonmetal' },
    { symbol: 'Cl', category: 'halogen' },
    { symbol: 'Ar', category: 'noble' },
    { symbol: 'K',  category: 'alkali' },
    { symbol: 'Ca', category: 'alkaline' },
    { symbol: 'Sc', category: 'transition' },
    { symbol: 'Ti', category: 'transition' },
    { symbol: 'V',  category: 'transition' },
    { symbol: 'Cr', category: 'transition' },
    { symbol: 'Mn', category: 'transition' },
    { symbol: 'Fe', category: 'transition' },
    { symbol: 'Co', category: 'transition' },
    { symbol: 'Ni', category: 'transition' },
    { symbol: 'Cu', category: 'transition' },
    { symbol: 'Zn', category: 'transition' },
    { symbol: 'Ga', category: 'post-transition' },
    { symbol: 'Ge', category: 'metalloid' },
    { symbol: 'As', category: 'metalloid' },
    { symbol: 'Se', category: 'nonmetal' },
    { symbol: 'Br', category: 'halogen' },
    { symbol: 'Kr', category: 'noble' },
    { symbol: 'Rb', category: 'alkali' },
    { symbol: 'Sr', category: 'alkaline' },
    { symbol: 'Y',  category: 'transition' },
    { symbol: 'Zr', category: 'transition' },
    { symbol: 'Nb', category: 'transition' },
    { symbol: 'Mo', category: 'transition' },
    { symbol: 'Tc', category: 'transition' },
    { symbol: 'Ru', category: 'transition' },
    { symbol: 'Rh', category: 'transition' },
    { symbol: 'Pd', category: 'transition' },
    { symbol: 'Ag', category: 'transition' },
    { symbol: 'Cd', category: 'transition' },
    { symbol: 'In', category: 'post-transition' },
    { symbol: 'Sn', category: 'post-transition' },
    { symbol: 'Sb', category: 'metalloid' },
    { symbol: 'Te', category: 'metalloid' },
    { symbol: 'I',  category: 'halogen' },
    { symbol: 'Xe', category: 'noble' },
    { symbol: 'Cs', category: 'alkali' },
    { symbol: 'Ba', category: 'alkaline' },
    { symbol: 'La', category: 'lanthanide' },
    { symbol: 'Ce', category: 'lanthanide' },
    { symbol: 'Pr', category: 'lanthanide' },
];

const categoryColors = {
    'nonmetal':        '#A8D8A8',
    'noble':           '#C4B8E0',
    'alkali':          '#F4A460',
    'alkaline':        '#F0D060',
    'metalloid':       '#C8B89C',
    'halogen':         '#A8D8D8',
    'transition':      '#F0C0C0',
    'post-transition': '#CCCCCC',
    'lanthanide':      '#F0B8D8',
};

function drawCell(ctx, el, number, x, y, size) {
    /* Background */
    ctx.fillStyle = 'black';
    ctx.fillRect(x, y, size, size);

    /* Atomic number — small, top-left */
    const numSize = Math.round(size * 0.14);
    ctx.fillStyle = '#aaa';
    ctx.font = `${numSize}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(String(number), x + 4, y + 3);

    /* Symbol — large, centered */
    const symSize = Math.round(size * 0.45);
    ctx.fillStyle = 'white';
    ctx.font = `bold ${symSize}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(el.symbol, x + size / 2, y + size * 0.55);
}

export default function(encoder, date) {
    const h = date.getHours();
    const m = date.getMinutes();

    const cols = encoder.columns || 42;
    const fullW = cols * 12;
    const cellSize = Math.floor(fullW / 3.5);
    const gap = Math.round(cellSize * 0.12);

    const totalW = 2 * cellSize + gap;
    const W = Math.ceil(totalW / 8) * 8;
    const H = Math.ceil(cellSize / 8) * 8;

    const canvas = new OffscreenCanvas(W, H);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, W, H);

    const startX = Math.round((W - totalW) / 2);
    let x = startX;

    /* Hour element */
    if (h > 0) {
        drawCell(ctx, elements[h], h, x, 0, cellSize);
    }
    x += cellSize + gap;

    /* Minute element */
    if (m > 0) {
        drawCell(ctx, elements[m], m, x, 0, cellSize);
    }

    const imageData = ctx.getImageData(0, 0, W, H);
    encoder
        .align('center')
        .image(imageData, W, H, 'atkinson')
        .newline();

    return encoder;
}
