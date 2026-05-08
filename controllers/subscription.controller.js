import mongoose from "mongoose";

import Subscription from "../models/subscription.model.js";

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Subscription created successfully",
      data: {
        subscription,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserSubscriptionsById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      const error = new Error("Invalid user ID format");
      error.statusCode = 400;
      throw error;
    }
    
    if (req.user._id.toString() !== req.params.id) {
      const error = new Error("Unauthorized access to subscriptions");
      error.status = 403;
      throw error;
    }

    const userSubscriptions = await Subscription.find({ user: req.params.id });

    res.status(200).json({
      success: true,
      message: "User subscriptions retrieved successfully",
      data: {
        subscriptions: userSubscriptions,
      },
    });
  } catch (error) {
    next(error);
  }
};
