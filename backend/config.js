import express from "express";
import cors from "cors";
import session from "express-session";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(session({
  secret: "#login_demo_only11223344", //process.env.SESSION_SECRET
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    maxAge: 30 * 60 * 1000
  }
}));

app.use(express.json());

export default app;