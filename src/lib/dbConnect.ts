import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already Connected to the Database!!!");
  }

  try {
    const db = await mongoose.connect(process.env.MONGO_DB_URI || "", {});
    connection.isConnected = db.connections[0].readyState;
    console.log("Database connected successfully !!!");
  } catch (error) {
    console.log("Database connection failed !!!");
    process.exit(1);
  }
}

export default dbConnect;
