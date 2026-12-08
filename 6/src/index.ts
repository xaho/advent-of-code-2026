import fs from 'node:fs';

type Light = { nr: string, neighbors: Set<string> };

function parse(filename: string): Light[] {
    return fs.readFileSync(filename, 'utf-8').trim().split('\n').map(row => {
        let [nr, rest] = row.split('-');
        let neighbors = new Set(rest?.split(','));
        if (nr === undefined) throw new Error('nah');
        return {nr, neighbors}
    });
}

const input = parse('../data/input.txt');
const example = parse('../data/example.txt');

function process(lights: Light[]): string {
    let map: { [key: string]: Set<string> } = {};
    for (let light of lights) {
        const set = map[light.nr] ??= new Set();
        for (let neighbor of light.neighbors) {
            (map[neighbor] ??= new Set()).add(light.nr);
            set.add(neighbor);
        }
    }
    const width = Math.sqrt(Object.keys(map).length);

    function findNextDiagonal(id: string, excluding?: string): string {
        let neighbors = map[id];
        if (neighbors === undefined) throw new Error();
        // create array of neighbors and their neighbors, excluding this cell
        const n2 = Array.from(neighbors).map(nid =>
            ({id: nid, neighbors: map[nid]?.difference(new Set([id])) ?? new Set()}));
        let intersection: Set<string> | undefined;
        for (let el of n2) {
            // skip the previous node as we don't want to go back
            if (excluding && el.neighbors.has(excluding)) continue;
            intersection = intersection === undefined ? el.neighbors : intersection?.intersection(el.neighbors);
        }
        const nextDiagonal = intersection?.values().toArray()[0];
        if (intersection?.size !== 1 || nextDiagonal === undefined) throw new Error();
        return nextDiagonal;
    }

    let result = "";
    for (let [id, neighbors] of Object.entries(map)) {
        if (neighbors.size === 2) {
            let prev = id;
            for (let i = 0; i < (width-1)/2; i++) {
                let newNeighbor = findNextDiagonal(id, prev);
                prev = id;
                result = id = newNeighbor
            }
            break;
        }
    }
    return result;
}

console.log('part 1', process(input));
