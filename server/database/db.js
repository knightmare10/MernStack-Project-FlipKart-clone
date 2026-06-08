import mongoose from "mongoose";

export const Connection = async (username, password) => {

    const URL = `mongodb+srv://${username}:${password}@ecomerce-web.gqgmbcd.mongodb.net/?appName=ecomerce-web`;
    


    try {
        await mongoose.connect(URL);
        console.log("Database connected successfully");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

export default Connection;