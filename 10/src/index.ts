import fs from 'node:fs';

type Grid = string[][];

const WALL = '#';
const EMPTY = '.';
const ROBOT = '@';
const SHELTER = 'S';

function parse(filename: string): Grid[] {
    return fs.readFileSync(filename, 'utf-8').trim().split('\n\n')
        .map(grid => grid.split('\n').map(row => row.split('')));
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

function processGrid(grid: Grid) {
    let shelters: { x: number, y: number }[] = [];
    let robots: { x: number, y: number }[] = [];
    grid.forEach((row, y) => {
        const re = /(?<shelter>S)|(?<robot>@)/g;
        let match;
        let line = row.join('');
        while (match = re.exec(line)) {
            if (match.groups?.['shelter']) {
                shelters.push({x: match.index, y});
            } else if (match.groups?.['robot']) {
                robots.push({x: match.index, y});
            }
        }
    });
    for (let shelter of shelters) {
        const {x, y} = shelter;
        flood(grid, {x: x - 1, y}, 1);
        flood(grid, {x: x + 1, y}, 1);
        flood(grid, {x, y: y - 1}, 1);
        flood(grid, {x, y: y + 1}, 1);
    }
    let result = 0;
    for (let robot of robots) {
        const shortestDistance = [
            grid[robot.y]?.[robot.x - 1],
            grid[robot.y]?.[robot.x + 1],
            grid[robot.y - 1]?.[robot.x],
            grid[robot.y + 1]?.[robot.x],
        ]
            .filter(x => ![undefined, WALL, ROBOT, SHELTER, EMPTY].includes(x))
            .filter(x => x !== undefined)
            .map(c => parseInt(c) + 1)
            .reduce((prev, cur) => Math.min(prev, cur), Infinity);
        result += shortestDistance;
    }
    return result;
}

function flood(grid: Grid, {x, y}: { x: number, y: number }, distance: number): void {
    const cell = grid[y]?.[x];
    if ([undefined, WALL, ROBOT, SHELTER].includes(cell)) return;
    if (grid[y]?.[x] !== EMPTY) return;
    grid[y][x] = distance.toString();
    flood(grid, {x: x - 1, y}, distance + 1);
    flood(grid, {x: x + 1, y}, distance + 1);
    flood(grid, {x, y: y - 1}, distance + 1);
    flood(grid, {x, y: y + 1}, distance + 1);
}

function process(grids: Grid[]): number {
    return grids.reduce((prev, cur) => prev * processGrid(cur),1);
}

console.log('part 1', process(input));
