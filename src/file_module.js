import fs from 'fs/promises';
import path from 'path';
import { json } from 'stream/consumers';

export async function fileModule() {
    const user = {
        name: 'Mengheng',
        job: 'der lg'
    }
    // Writing to file
    await fs.writeFile('users.txt', JSON.stringify(user))
    console.log('Written');

    // Reading from file

    try {
        await fs.access('users.txt')
        const data = await fs.readFile('users.txt', 'utf8')
        const content = JSON.parse(data)
        console.log(content)
    } catch (err) {
        console.log('Eorr reading file', err)
    }

    //delete file
    await fs.unlink('users.txt');
    console.log('Deleted');

}