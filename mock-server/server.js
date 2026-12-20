const http = require("http");

const PORT = 3001;

const MOCKS = {
    "/ca276e65-744d-4dc8-82a1-ee073aaf987b": { min: 1, max: 100 },
    "/15e130c5-a7bb-40ec-906a-c7f1d1962e39": {
        rangeValues: [1.99, 5.99, 10.99, 30.99, 50.99, 70.99],
    },
};

const server = http.createServer((req, res) => {
    const pathname = req.url.split("?")[0];
    const payload = MOCKS[pathname];
    console.log(`[mock] ${req.method} ${req.url} -> ${payload ? 200 : 404}`);

    res.setHeader("Content-Type", "application/json");

    if (payload) {
        res.end(JSON.stringify(payload));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

server.listen(PORT, () => {
    console.log(`Mock server escuchando en http://localhost:${PORT}`);
});
