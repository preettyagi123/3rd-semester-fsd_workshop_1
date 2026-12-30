
const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully");

        const db = client.db("studentDB");
        const collection = db.collection("students"); 

        
        await collection.insertMany([
            { name: "Rahul", age: 19, course: "CSE" },
            { name: "Aman", age: 21, course: "CSE" },
            { name: "Priya", age: 22, course: "IT" },
            { name: "Rohan", age: 20, course: "CSE" },
            { name: "Neha", age: 23, course: "IT" }
        ]);

        console.log("5 Students Inserted Successfully");

        
        const result = await collection.find({
            age: { $gt: 20 }
        }).toArray();

        console.log("\nStudents with age greater than 20:");
        console.log(result);

        
        await collection.updateOne(
            { name: "Rahul" },
            { $set: { age: 21 } }
        );

        console.log("\nStudent Age Updated Successfully");

        
        await collection.deleteOne({
            name: "Rohan"
        });

        console.log("\nStudent Deleted Successfully");

        
        const finalData = await collection.find().toArray();

        console.log("\nFinal Student Records:");
        console.log(finalData);

    }
    catch (error) {
        console.log(error);
    }
    finally {
        await client.close();
    }
}

main();
// node Experiment-8/Experiment-8.js