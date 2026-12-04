import fs from 'node:fs';

type Tree = '#';
type Ground = '.';
type Square = Tree | Ground;
type Grid = Square[][];

function parse(filename: string): Grid {
    return fs.readFileSync(filename, 'utf-8').trim().split('\n').filter(x => x).map(r => r.split('')) as Grid;
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

function process(grid: Grid, part2 = false): number {
    let grids = 0;
    const length = grid.length;
    grid.forEach((row, rowIndex) => {
        row.forEach((cell, columnIndex) => {
            if (cell === '.') return;
            for (let x = 1; x < length; x++) {
                if (columnIndex + x >= length || rowIndex + x >= length) {
                    continue;
                }
                if (
                    grid[rowIndex]?.[columnIndex + x] === '#'
                    && grid[rowIndex + x]?.[columnIndex] === '#'
                    && grid[rowIndex + x]?.[columnIndex + x] === '#'
                ) {
                    grids++;
                }
            }
            if (!part2) return;
            for (let yOffset = 1; yOffset < length; yOffset++) {
                for (let xOffset = 1; xOffset < length; xOffset++) {
                    if (xOffset === 0 && yOffset === 0) continue;
                    if (grid[rowIndex + yOffset]?.[columnIndex + xOffset] === '#'
                        && grid[rowIndex + xOffset + yOffset]?.[columnIndex - yOffset + xOffset] === '#'
                        && grid[rowIndex + xOffset]?.[columnIndex - yOffset] === '#'
                    ) {
                        grids++;
                    }
                }
            }
        });
    })
    return grids;
}

console.log('part 1', process(input));
console.log('part 2', process(input, true));

