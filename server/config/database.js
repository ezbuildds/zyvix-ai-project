import { MongoClient } from "mongodb";
import "dotenv/config";

const client = new MongoClient(process.env.MONGODB_URL);
let db;
let connectionPromise;
export default async function dbConnection() {
    try {
        if (db) return db;
        if (!connectionPromise) {
            connectionPromise = client.connect()
                .then(() => {
                    db = client.db("zyvix");
                    console.log("Mongodb connected ✅🎉");
                    return db;
                })
                .catch((error) => {
                    connectionPromise = null;
                    throw error;
                });
        }

        return await connectionPromise;

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        throw error;
    }
}
