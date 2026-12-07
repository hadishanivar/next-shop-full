import mongoose from "mongoose";

async function connect() {
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shopping";
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
}

const convertToObject = (doc) => {
    doc._id = doc._id.toString();
    return doc;
};

const db = { connect, convertToObject };
export default db;