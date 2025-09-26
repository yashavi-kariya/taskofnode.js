const http = require("http");

const PORT = 3000;
const server = http.createServer((req, res) => {
    res.writeHead(200,
        { "content-Type": "text/plain0" });
    res.end("Hello! this is node.js http server");
});
server.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);
});