import express, {Application} from "express";
import cors from "cors";
import recipeRouter from "./routes/recipe.routes";

const app:Application = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/rezepte", recipeRouter);

export default app;