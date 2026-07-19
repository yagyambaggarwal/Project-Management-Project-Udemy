import express from "express"
import cors from "cors"

const app = express();

app.use(express.json({limit : "16kb"}));
app.use(express.urlencoded({extended : true, limit : "16kb"}))
app.use(express.static("public"))

app.use(cors(
    {
        origin : process.env.CORS_ORIGIN?.split(",") || "http:localhost:5173",
        credentials : true,
        methods : ["GET", "POST", "PATCH", "DELETE", "PUT", "OPTIONS"],
        allowedHeaders : ["Content-Type", "Authorization"]
    }
));


// import the routes
import healthCheckRoutes from "./routes/healthcheck.routes.js";

app.use("/api/v1/healthcheck", healthCheckRoutes)



export default app;