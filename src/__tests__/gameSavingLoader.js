import {GameSavingLoader} from '../classes/gameSavingLoader.js'

const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

test('GameSavingLoader async/awaid',async  () => {
   const saving = await GameSavingLoader.load();
    expect(saving).toBe(data)
})

test('GameSavingLoader then/catch',async  () => {
   GameSavingLoader.loadThenCatch().then(saving => expect(saving).toBe(data)) 
})
