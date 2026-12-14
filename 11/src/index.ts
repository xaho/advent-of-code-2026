import fs from 'node:fs';

function parse(filename: string): number {
    const conditionRegex = /(?<mutation>.*)if (?<condition>acc [<>] -?\d+)/;
    let acc = 2026;
    fs.readFileSync(filename, 'utf-8').trim().split('\n')
        .map(line => {
            if (conditionRegex.test(line)) {
                let {mutation, condition} = conditionRegex.exec(line)?.groups!;
                let result = false;
                // if using eval in advent of code is bad, I don't want to be good
                eval(`if (${condition}) result = true;`);
                if (result) eval(mutation!);
            } else {
                eval(line);
            }
        });
    return acc;
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

console.log('part 1', input);
