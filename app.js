import express from "express";
import schoolRoutes from "./routes/schoolRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());

app.use("/", schoolRoutes);

app.use(errorMiddleware);

app.listen(3000, () => {
  console.log("server is running");
});