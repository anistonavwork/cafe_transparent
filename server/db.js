import mongoose from "mongoose";

export async function connectDB(uri) {
  if (!uri) throw new Error("MONGODB_URI is missing");
  // recommended options (Mongoose 7+)
  await mongoose.connect(uri, { autoIndex: true });
  console.log("✅ MongoDB connected:", mongoose.connection.name);
}

export function onExitCloseDB() {
  process.on("SIGINT", async () => {
    await mongoose.connection.close();
    console.log("🛑 MongoDB connection closed");
    process.exit(0);
  });
}
