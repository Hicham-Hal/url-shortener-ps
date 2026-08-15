import e from "express";
import connectDB from "./lib/connectDb.js";
import route from './user.route.js'

const app = e()
const PORT = process.env.PORT || 3000

app.use(e.json())
app.use('/shorten', route)

app.get('/:id')

app.listen(PORT, () => {
    console.log(`The server is running on PORT: ${PORT}`)
    connectDB()
})
