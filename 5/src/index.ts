import fs from 'node:fs';

function parse(filename: string): string[] {
    return fs.readFileSync(filename, 'utf-8').trim().split(' ').map(button => button.replace(/[\[\]]/g, ''));
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

type Microwave = {
    numbers: string[]
    buttons: Button[]
}

type Button =
    { type: 'multiply' | 'divide', number: number }
    | { type: 'replace', from: string, to: string }
    | { type: 'octal' | 'backspace' }
    | { type: 'number', number: string };
let reachableNrs: { [key: string]: boolean } = {};

function process(buttons: string[]): number {
    let microwave: Microwave = {
        buttons: [],
        numbers: [],
    };
    const nrs = '1234567890'.split('');
    microwave = buttons.reduce((acc, cur) => {
        if (nrs.includes((cur))) {
            acc.numbers.push(cur);
            acc.buttons.push({type: 'number', number: cur})
        } else if (cur.startsWith('/')) {
            acc.buttons.push({type: 'divide', number: +cur.substring(1)})
        } else if (cur.startsWith('*')) {
            acc.buttons.push({type: 'multiply', number: +cur.substring(1)})
        } else if (cur === 'oct') {
            acc.buttons.push({type: 'octal'})
        } else if (cur === 'bksp') {
            acc.buttons.push({type: 'backspace'})
        } else {
            let [from, to] = cur.split('->');
            if (from && to) {
                acc.buttons.push({type: 'replace', from, to})
            }
        }
        return acc;
    }, microwave);
    // start with a number, then go through all combinations of all keys
    for (let button1 of microwave.buttons) {
        let number = "0";
        reachableNrs[calculate(number, button1)] = true;
        for (let button2 of microwave.buttons) {
            reachableNrs[calculate(number, button1, button2)] = true;
            for (let button3 of microwave.buttons) {
                const result = calculate(number, button1, button2, button3);
                reachableNrs[result] = true;
            }
        }
    }
    return Object.keys(reachableNrs).reduce((a, b) => +a + (+b), 0);
}

function calculate(number: string, button1: Button, button2?: Button, button3?: Button): string {
    let result = number;
    switch (button1.type) {
        case "octal":
            result = (+number).toString(8);
            break;
        case "backspace":
            result = number.substring(0, number.length-1);
            if (result === "") result = "0";
            break;
        case "divide":
            result = Math.floor(+number / button1.number).toString();
            break;
        case "replace":
            result = number.replaceAll(button1.from, button1.to);
            break;
        case "number":
            if (number === '0') result = button1.number
            else result = (+number +button1.number).toString();
            break;
        case "multiply":
            result = (+number * button1.number).toString();
            break
    }
    if (button2 && button3) {
        result = calculate(result, button2, button3);
        reachableNrs[result] = true;
    } else if (button2) {
        result = calculate(result, button2);
        reachableNrs[result] = true;
    }
    return result;
}

console.log('part 1', process(input));
