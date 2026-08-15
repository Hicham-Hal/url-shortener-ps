import {configDotenv} from 'dotenv'
import mongoose from 'mongoose'

configDotenv()

async function connectDB(){
    const URI = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.fqtkwsn.mongodb.net/?appName=Cluster0`
    try{
        await mongoose.connect(URI)
        console.log('Db connected')
    }catch(err){
        console.log(err)
    }
}

export default connectDB;