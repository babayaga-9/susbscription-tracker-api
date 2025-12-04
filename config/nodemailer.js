import nodemailer from "nodemailer";
import { GMAIL_PASS } from "./env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kavirajsinghbhati04@gmail.com",
    pass: GMAIL_PASS,
  },
});
export default transporter;
