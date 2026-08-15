import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    shortCode: {
        type: String,
        required: true
    },
    accessCount: {
        type: Number,
        default: 0
    }
}, { timestamps: true })

urlSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id.toString()
        delete ret._id;
        delete ret.__v;
        delete ret.accessCount;
        return ret
    }
})

const URL = mongoose.model('url', urlSchema)

export default URL