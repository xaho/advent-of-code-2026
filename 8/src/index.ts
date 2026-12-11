import fs from 'node:fs';

function parse(filename: string): {seed: string, start: number, length: number } {
    const [seed, start, length] = fs.readFileSync(filename, 'utf-8').trim().split('\n').map(row => row.split(': ')[1]);
    if (seed === undefined || start === undefined || length === undefined) {
        throw new Error('Invalid input');
    }
    return {seed, start: +start, length: +length};
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

function process({seed, start, length}: {seed: string, start: number, length: number }): string {
    let result = "";
    let password = seed;
    let i = 0;
    let l = 1;
    while (password.length < start+length) {
        console.log({i,l,password});
        password = password + password.substring(i,i+l).split('').reverse().join('');
        i++;
        l++;
    }
    console.log({password});
    return password.substring(start-1, start-1+length);
}

console.log('part 1', process(input));
