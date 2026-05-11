import fs from 'fs/promises'


export async function fileDemo() {
    const data = 'hello my name is Mengheng.\nI am a jobless.\nI am happy'
    try {
        const content = await fs.appendFile('test.txt', data );
        console.log('appended the file');

        const fileContent = await fs.readFile('test.txt', 'utf8');
        console.log('here is the content of the file', fileContent);
        console.log('here is the content of the file', fileContent.split('\n').length);


    } catch (err) {
        console.log('Error Appending the file', err)
    }
    
}