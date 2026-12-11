import express, { Application } from "express"
import { errorHandler } from "./middlewares/errorHandler.js"
import userRouter from "./routes/user.routes.js";


const app:Application = express ()
app.use(express.json());

app.use("/", userRouter)





app.use(errorHandler)

export default app