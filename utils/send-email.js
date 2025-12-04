import dayjs from "dayjs";
import { emailTemplates } from "./email-template";
import transporter from "../config/nodemailer";

export const sendReminderEmail = async ({ to, type, subscription }) => {
  if (!to || !type) throw new Error("Missing required parameters");
  const template = emailTemplates.find((t) => t.label === type);
  if (!template) throw new Error("Invalid email type");
  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format("MMM DD YYYY"),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
    paymentMethod: subscription.paymentMethod,
  };
  const message = template.generateBody(mailInfo);
  const subject = template.generateSubject(mailInfo);

  const mailOptions = {
    from: "kavirajsinghbhati04@gmail.com",
    to: to,
    subject: subject,
    html: message,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) return console.log(error, "Error sending mail");
    console.log("Email sent: ", info.response);
  });
};
