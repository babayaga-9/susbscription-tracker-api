import { Router } from "express";
import {
  createSubscription,
  getAllSubscriptions,
  getSubscription,
  getSubscriptionsForUser,
} from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", authorize, getAllSubscriptions);
subscriptionRouter.post("/", authorize, createSubscription);
subscriptionRouter.get("/:id", authorize, getSubscription);
subscriptionRouter.get("/user/:id", authorize, getSubscriptionsForUser);
subscriptionRouter.put("/:id", (req, res) =>
  res.send({ message: "Update subscription" }),
);
subscriptionRouter.delete("/:id", (req, res) =>
  res.send({ message: "delete subscription" }),
);
subscriptionRouter.put("/:id/cancel", (req, res) =>
  res.send({ message: "Cancel subscription" }),
);
subscriptionRouter.get("/upcoming-renewals", (req, res) =>
  res.send({ message: "Get upcoming renewals" }),
);
export default subscriptionRouter;
