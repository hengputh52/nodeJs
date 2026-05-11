import fs from 'fs/promises'

export async function readMyFile() {
    try {
        console.log('reading the file......')
        const data = await fs.readFile('file.txt', 'utf8');
        const contentLength = data.length
        console.log('content \n', data);
        console.log('content \n', contentLength);
        
    } catch (err) {
        console.error('Error Reading File', err.message);
    }

}

