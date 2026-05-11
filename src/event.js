import fs from 'fs'

export function eventLoop() {
    const fileContent = fs.readFileSync('file.txt')
    console.log('1 - read the sync file')

    console.log('reading file ......')
    // these line run after the node finishs reading
    fs.readFile('file.txt', 'utf8', (err, data) => {
        console.log(' 1- read file in arsyn\n', data);
    })

    console.log('operation done')

    return {fileContent}
}