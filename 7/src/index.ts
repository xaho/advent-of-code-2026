import fs from 'node:fs';
import assert from 'node:assert';

type Overview = {
    exactLocations: { [pos: string]: { x: number, y: number } }
    betweenLocations: { [pos: string]: { a: { x: number, y: number } | string, b: { x: number, y: number } | string } }
    offsetLocations: { [pos: string]: { from: string, offset: { x: number, yOffset: number } } }
}

const AtRegex = /(?<pos>\w+) is at (?<x>\d+),(?<y>\d+)/;
const BetweenRegex = /(?<pos>\w+) is between (?<a>\w+) and (?<b>\w+)/;
const OffsetRegex = /(?<pos>\w+) is (?<x>[+\-]\d+),(?<y>[+\-]\d+) from (?<from>\w+)/;

function parse(filename: string): Overview {
    let overview: Overview = {exactLocations: {}, betweenLocations: {}, offsetLocations: {}};
    return fs.readFileSync(filename, 'utf-8').trim().split('\n').reduce((overview: Overview, row: string) => {
        let match;
        if ((match = AtRegex.exec(row))) {
            const {pos, x, y} = match.groups ?? {};
            if (pos && x && y) {
                overview.exactLocations[pos] = {x: parseInt(x), y: parseInt(y)};
            }
        } else if ((match = BetweenRegex.exec(row))) {
            const {pos, a, b} = match.groups ?? {};
            if (pos && a && b) {
                overview.betweenLocations[pos] = {a, b};
            }
        } else if ((match = OffsetRegex.exec(row))) {
            const {pos, x, y, from} = match.groups ?? {};
            if (pos && x && y && from) {
                overview.offsetLocations[pos] = {offset: {x: parseInt(x), yOffset: parseInt(y)}, from};
            }
        }
        return overview;
    }, overview);
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

function process(overview: Overview): { x: number, y: number } | undefined {
    let progress = 0;
    while (true) {
        for (let [x, {from, offset: {x: xOffset, yOffset}}] of Object.entries(overview.offsetLocations)) {
            const offsetLocation = overview.exactLocations[from];
            if (!offsetLocation) continue;
            progress++;
            overview.exactLocations[x] = {x: offsetLocation.x + xOffset, y: offsetLocation.y + yOffset}
            delete overview.offsetLocations[x];
        }
        for (let [x, {a, b}] of Object.entries(overview.betweenLocations)) {
            if (typeof a !== 'string' || typeof b !== 'string') continue;
            const aLocation = overview.exactLocations[a];
            const bLocation = overview.exactLocations[b];
            if (aLocation === undefined || bLocation === undefined) continue;
            progress++;
            overview.exactLocations[x] = {x: (aLocation.x + bLocation.x) / 2, y: (aLocation.y + bLocation.y) / 2}
            delete overview.betweenLocations[x];
        }
        if (progress === 0) break;
        progress = 0;
    }
    return overview.exactLocations['SHOVEL'];
}

assert.deepEqual(process(example), {x: 10185, y: 13797})
console.log('part 1', process(input));
