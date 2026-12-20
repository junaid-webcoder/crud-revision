import http from "http"

const userData = [
    {
        name: "Junaid",
        age: 20,
        city: noida
    },
    {
        name: "Bablu",
        age: 30,
        city: Gonda
    },
        {
        name: "SRK",
        age: 50,
        city: Mumbai
    }
]

http.createServer((req, res) => {
    res.header("Content-Type", "application/json")
    res.write(JSON.stringify(userData))
    res.end()
}).listen(6000)