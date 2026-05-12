import http from 'http'

const user = ['Sokha', 'Bopha'];
const message = {message: 'Not Found'}

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    console.log('Reqest', req.method, req.url)
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        res.end('Welcome')
    } else if (req.url === '/users' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(user))
    } else {
        res.writeHead(404);
        res.end(JSON.stringify(message))
    }
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});