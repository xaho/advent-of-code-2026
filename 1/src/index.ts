import fs from 'node:fs';

function parse(filename: string) {
    return fs.readFileSync(filename, 'utf-8').split('\n').filter(x => x).map(x => +x).sort((a,b) => a-b)
}

function count(nrs: number[]): {[key: number]: number} {
    let cnt: {[key: number]: number} = {};
    nrs.reduce((prev, cur) => {
        prev[cur] ??= 0;
        prev[cur]++;
        return prev;
    }, cnt)
    return cnt;
}

function sort(counts: {[key: number]: number}): [string, number][] {
    return Object.entries(counts).sort((a, b) => {
        let [_aNr, aCount] = a;
        let [_bNr, bCount] = b;
        return bCount - aCount;
    });
}

const input = parse('../data/input.txt');
// const example = parse('../data/example.txt');

console.log('part 1', sort(count(input)).slice(0,3).map(([nr, _count]) => +nr).reduce((a,b) => +a * +b));
console.log('part 2', sort(count(input)).slice(-3).map(([nr, _count]) => +nr).reduce((a,b) => +a * +b));

