import fs from 'node:fs';

type waypoints = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

function parse(filename: string): waypoints[] {
    return fs.readFileSync(filename, 'utf-8').trim().split('').filter(x => x) as waypoints[];
}

const input = parse('../data/input.txt');
const example = 'vrvbvg'.split('');

const wpMap: { [key in waypoints]: number } = {'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5}

function process(program: waypoints[]): number {
    let total = 0;
    let i = 0;
    for (let letter of program) {
        // console.log({letter})
        if (wpMap[letter] === i) total += 6;
        else {
            let next = wpMap[letter];
            if (next === undefined) console.log({letter});
            if (next < i) next += 6;
            total += next - i;
            // console.log(next-i, {next, i})
            i = next % 6;
        }
    }
    return total;
}

console.log('part 1', process(input));

// part 2
function sort(program: waypoints[]): waypoints[] {
    return program.sort((a, b) => wpMap[b] - wpMap[a]);
}

const sorted = sort(input);
const rIndex = sorted.indexOf('r');
const longestProgram = sorted.slice(rIndex).concat(sorted.slice(0, rIndex));
console.log('part 2', process(longestProgram))

