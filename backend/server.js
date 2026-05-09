import express from "express"
import { createServer } from "http"
import { Server } from "socket.io"
import { YSocketIO } from "y-socket.io/dist/server"

const app = express()
const httpServer = createServer(app)


const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    }
})

const ySocketIO = new YSocketIO(io) // yjs ka setup yaha pe complete hojata hai ...
ySocketIO.initialize()



app.get("/", (req, res) => { //check karta hai ki server propely chl raha hai...
    res.status(200).json({
        message: "hello world",
        success: true
    })
})


app.get('/health', (req, res) => { //health aws me routes hote hai check karte hai ki server propely chl raha hai ya nhi...
    res.status(200).json({
        message: "ok",
        success: true
    })
})

httpServer.listen(3000, () => {
    console.log("Server is running on port 3000")
})