
const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully");

        const db = client.db("studentDB");

        await db.createCollection("students");

        console.log("Database: studentDB");
        console.log("Collection: students created");
    }
    catch (error) {
        console.log(error);
    }
    finally {
        await client.close();
    }
}

main();
//  node Experiment-7/Experiment-7.js