import { SERVER_URL } from "../config/env.js";
import workflowClient from "../config/workflow.js";
import Subscription from "../models/subscription.model.js";

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    // workflow code here
    const { workflowId } = await workflowClient.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscription-reminder`,
      body: {
        subscriptionId: subscription._id,
      },
      headers: {
        "content-type": "application/json",
      },
      retries: 0,
    });

    res.status(201).json({
      success: true,
      message: "Subscription created successfully!",
      data: { subscription, workflowId },
    });
  } catch (err) {
    next(err);
  }
};

export const getSubscription = async (req, res, next) => {
  try {
    const subscriptionId = req.params.id;
    const subscription = await Subscription.findOne({ _id: subscriptionId });
    if (!subscription) {
      const error = new Error("Subscription not found!");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({
      message: "subscription found",
      success: true,
      data: subscription,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({});
    res.status(200).json({
      message: "subscriptions found",
      success: true,
      data: subscriptions,
    });
  } catch (err) {
    next(err);
  }
};

export const getSubscriptionsForUser = async (req, res, next) => {
  try {
    const userId = req.params.id;
    if (userId !== req.user._id) {
      const error = new Error(
        "You are not authorized to view the subscriptions!",
      );
      error.statusCode = 401;
      throw error;
    }
    const subscriptions = await Subscription.find({ user: userId });
    res.status(200).json({
      message: "subscriptions found",
      success: true,
      data: subscriptions,
    });
  } catch (err) {
    next(err);
  }
};
