import { connect } from "mongoose";
import { MONGODB_URI } from "../config/env.js";

const connectToDatabase = async () => {
  try {
    await connect(MONGODB_URI);
    console.log("Successfully connected to mongodb");
  } catch (err) {
    console.log("Error while connecting to mongodb", err);
  }
};

export default connectToDatabase;
