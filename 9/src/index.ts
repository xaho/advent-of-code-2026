import fs from 'node:fs';
import assert from 'node:assert';

function parse(filename: string): string[][] {
    return fs.readFileSync(filename, 'utf-8').trim().split('\n').map(row => row.split(''));
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');
const EMPTY = '.';
const WALL = '#';
const VERTICAL = '|';
const HORIZONTAL = '-';
const DOWN_RIGHT = 'F';
const DOWN_LEFT = '7';
const UP_RIGHT = 'L';
const UP_LEFT = 'J';
const POSSIBILITIES = [VERTICAL, HORIZONTAL, DOWN_RIGHT, DOWN_LEFT, UP_RIGHT, UP_LEFT];

function process(grid: string[][]): number {
    const size = grid.length;
    let progress = 0;
    while (true) {
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                let possibilities = POSSIBILITIES.slice();
                if (grid[y]?.[x] !== '.') continue;
                let up = grid[y - 1]?.[x];
                let left = grid[y]?.[x - 1];
                let right = grid[y]?.[x + 1];
                let down = grid[y + 1]?.[x];

                if (up && [VERTICAL, DOWN_RIGHT, DOWN_LEFT].includes(up))
                    possibilities = possibilities.filter(p => [VERTICAL, UP_LEFT, UP_RIGHT].includes(p));
                if (down && [VERTICAL, UP_RIGHT, UP_LEFT].includes(down))
                    possibilities = possibilities.filter(p => [VERTICAL, DOWN_LEFT, DOWN_RIGHT].includes(p));
                if (left && [HORIZONTAL, UP_RIGHT, DOWN_RIGHT].includes(left))
                    possibilities = possibilities.filter(p => [HORIZONTAL, UP_LEFT, DOWN_LEFT].includes(p));
                if (right && [HORIZONTAL, UP_LEFT, DOWN_LEFT].includes(right))
                    possibilities = possibilities.filter(p => [HORIZONTAL, UP_RIGHT, DOWN_RIGHT].includes(p));
                if ([undefined, WALL, HORIZONTAL, UP_RIGHT, UP_LEFT].includes(up))
                    possibilities = possibilities.filter(p => p !== VERTICAL && p !== UP_LEFT && p !== UP_RIGHT);
                if ([undefined, WALL, VERTICAL, UP_LEFT, DOWN_LEFT].includes(left))
                    possibilities = possibilities.filter(p => p !== HORIZONTAL && p !== DOWN_LEFT && p !== UP_LEFT);
                if ([undefined, WALL, VERTICAL, UP_RIGHT, DOWN_RIGHT].includes(right))
                    possibilities = possibilities.filter(p => p !== HORIZONTAL && p !== DOWN_RIGHT && p !== UP_RIGHT);
                if ([undefined, WALL, HORIZONTAL, DOWN_LEFT, DOWN_RIGHT].includes(down))
                    possibilities = possibilities.filter(p => p !== VERTICAL && p !== DOWN_LEFT && p !== DOWN_RIGHT);

                if (possibilities.length === 1) {
                    if (grid[y]?.[x] !== undefined && possibilities[0] !== undefined) {
                        grid[y]![x] = possibilities[0];
                        progress++;
                    }
                }
            }
        }
        if (progress === 0) break;
        progress = 0;
    }
    return calculateTime(grid);
}

function calculateTime(grid: string[][]): number {
    let result = 0;
    const values: {[key: string]: number} = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13};
    grid.forEach((row, y) => {
        row.forEach((cell, x) => {
            if (values[cell] === undefined) return;
            result += values[cell] * (1 + y + (x * 1000));
        })
    })
    return result;
}

const TINY = `
F-7
|#|
L-J
`.trim().split('\n').map(row => row.split(''));
assert.equal(calculateTime(TINY), 50104);
assert.equal(process(example), 1853455);
console.log('part 1', process(input));
