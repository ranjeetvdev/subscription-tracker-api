import express from "express";
import cookieParser from "cookie-parser";

import { PORT } from "./config/env.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Welcome to the subscription Tracker API!");
});

app.use("/auth/v1/auth", authRouter);

app.use("/auth/v1/users", userRouter);

app.use("/auth/v1/subscriptions", subscriptionRouter);

app.use(errorMiddleware);

app.listen(PORT, async () => {
  await connectToDatabase();

  console.log(
    `Subscription Tracker API is running on http://localhost:${PORT}`,
  );
});
