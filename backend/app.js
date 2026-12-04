import app from "./config.js";
import route1 from "./routes/sign-in_sign-up.js";

app.use("/api", route1);

app.listen(3000, () => console.log("Server is Running..."));
