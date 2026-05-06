import express from "express";

import { PORT } from "./config/env.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the subscription Tracker API!");
});

app.use("/auth/v1/auth", authRouter);

app.use("/auth/v1/users", userRouter);

app.use("/auth/v1/subscriptions", subscriptionRouter);

app.listen(PORT, async () => {
  await connectToDatabase();

  console.log(
    `Subscription Tracker API is running on http://localhost:${PORT}`,
  );
});
