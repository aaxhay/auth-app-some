import mongoose from "mongoose";

export async function connect() {
  try {
    mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("Mongodb Connected");
    });

    connection.on("error", (err) => {
        console.log("Something Went Wrong"+err);
        process.exit();
    });
  } catch (error) {
    console.log(error);
  }
}
