/**
 * Shared digit pixel patterns (5 wide x 7 tall) for ASCII/sideways clocks
 */

export const DIGIT_PATTERNS = {
    '0': [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
    ],
    '1': [
        [0,0,1,0,0],
        [0,1,1,0,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
        [0,1,1,1,0],
    ],
    '2': [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [0,0,0,0,1],
        [0,0,1,1,0],
        [0,1,0,0,0],
        [1,0,0,0,0],
        [1,1,1,1,1],
    ],
    '3': [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [0,0,0,0,1],
        [0,0,1,1,0],
        [0,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
    ],
    '4': [
        [0,0,0,1,0],
        [0,0,1,1,0],
        [0,1,0,1,0],
        [1,0,0,1,0],
        [1,1,1,1,1],
        [0,0,0,1,0],
        [0,0,0,1,0],
    ],
    '5': [
        [1,1,1,1,1],
        [1,0,0,0,0],
        [1,1,1,1,0],
        [0,0,0,0,1],
        [0,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
    ],
    '6': [
        [0,1,1,1,0],
        [1,0,0,0,0],
        [1,0,0,0,0],
        [1,1,1,1,0],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
    ],
    '7': [
        [1,1,1,1,1],
        [0,0,0,0,1],
        [0,0,0,1,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
        [0,0,1,0,0],
    ],
    '8': [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,0],
    ],
    '9': [
        [0,1,1,1,0],
        [1,0,0,0,1],
        [1,0,0,0,1],
        [0,1,1,1,1],
        [0,0,0,0,1],
        [0,0,0,0,1],
        [0,1,1,1,0],
    ],
    ':': [
        [0,0,0],
        [0,0,0],
        [0,1,0],
        [0,0,0],
        [0,1,0],
        [0,0,0],
        [0,0,0],
    ],
    ' ': [
        [0,0,0],
        [0,0,0],
        [0,0,0],
        [0,0,0],
        [0,0,0],
        [0,0,0],
        [0,0,0],
    ],
};

/**
 * Compose a text string into a pixel grid using digit patterns
 */
export function composeText(text) {
    const chars = text.split('');
    const height = 7;
    const charGrids = chars.map(c => DIGIT_PATTERNS[c]);

    let totalWidth = 0;
    for (let i = 0; i < charGrids.length; i++) {
        if (i > 0) totalWidth += 1;
        totalWidth += charGrids[i][0].length;
    }

    const grid = Array.from({ length: height }, () => Array(totalWidth).fill(0));
    let x = 0;
    for (let i = 0; i < charGrids.length; i++) {
        if (i > 0) x += 1;
        const cg = charGrids[i];
        for (let row = 0; row < height; row++) {
            for (let col = 0; col < cg[row].length; col++) {
                grid[row][x + col] = cg[row][col];
            }
        }
        x += cg[0].length;
    }

    return grid;
}

/**
 * Rotate a pixel grid 90 degrees clockwise.
 * When printed and the paper is turned 90 CCW (left edge up), the original content is visible.
 */
export function rotateCW(grid) {
    const H = grid.length;
    const W = grid[0].length;
    const result = Array.from({ length: W }, () => Array(H).fill(0));
    for (let r = 0; r < H; r++) {
        for (let c = 0; c < W; c++) {
            result[c][H - 1 - r] = grid[r][c];
        }
    }
    return result;
}

/**
 * Scale a pixel grid by sx horizontally and sy vertically
 */
export function scaleGrid(grid, sx, sy) {
    const result = [];
    for (const row of grid) {
        const newRow = [];
        for (const pixel of row) {
            for (let i = 0; i < sx; i++) {
                newRow.push(pixel);
            }
        }
        for (let j = 0; j < sy; j++) {
            result.push([...newRow]);
        }
    }
    return result;
}
