import json from '../functions/parser.js'
import read from '../functions/reader.js'

export class GameSavingLoader {
    static async load() {
        const data = await read();
        const value = await json(data);
        return value;
    }
    static loadThenCatch() {
    return read()
        .then((data) => {
            return json(data);
        })
        .then((value) => {
            return value;
        })
        .catch((error) => {
            throw error;
        });
    }
}