import express from "express";
import bcrypt from "bcryptjs";
import { getUserPassword, insertUser, getUserInfo } from "../helper/database.js";

const route = express.Router();


//Sign in
route.post("/sign-in", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashedPass = await getUserPassword(email);
    if (!hashedPass) {
      console.log("No email found")
      return res.status(401).json({ message: "Incorrect email or password. Please try again" });
    }

    const isMatch = await bcrypt.compare(password, hashedPass);
    if (!isMatch) {
      console.log("Incorrect password")
      return res.status(401).json({ message: "Incorrect email or password. Please try again" });
    }

    console.log("\n === Sign in ===")
    console.log(email)
    
    return res.status(200).json({ message: "Sign in Successful" });
  }
  catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
});


//Sign up
let usersSignedUp = 1;
route.post("/sign-up", async (req, res) => {
  try {
    const { username, email, course, password, acceptance } = req.body;

    const usernameRegex = /^[A-Za-z0-9 ]{3,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validCourse = [ "BSIT", "BSIS", "BSCS", "others" ];

    if (!username || !usernameRegex.test(username)) {
      console.log("Invalid username")
      return res.status(400).json({ message: "Invalid username. Do not include symbols in the username." });
    }
    if (username.length > 20) {
      console.log("Username too long")
      return res.status(400).json({ message: "Username too long. Enter username at least 20 below characters" });
    }
    if (username.length < 8) {
      console.log("Username too short")
      return res.status(400).json({ message: "Username too short. Enter username at least 8-20 characters" });
    }
    if (!email || !emailRegex.test(email)) {
      console.log("Invalid email")
      return res.status(400).json({ message: "Invalid email. Please enter your email properly" });
    }
    if (!validCourse.includes(course)) {
      console.log("Invalid course")
      return res.status(400).json({ message: "Invalid Course" });
    }
    if (password.length < 8) {
      console.log("Invalid password")
      return res.status(400).json({ message: "Password is too short. Make it 8 characters above" });
    }
    if (!acceptance) {
      console.log("User didn't accept the terms and policies")
      return res.status(403).json({ message: "You have to accept our terms and policies" });
    }

    const getUser = await getUserInfo(email);

    if (getUser) {
      console.log("Email already exist");
      return res.status(409).json({ message: "Your email already exist. You can use your another email accounts for our contact of you" });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    await insertUser({ username, email, course, password: hashedPass });

    console.log(`\n=== User Number ${usersSignedUp} ===`)
    console.log(`Username: ${username}`)
    console.log(`Email: ${email}`)
    console.log(`Course: ${course}`)
    console.log(`Password: ${hashedPass}`);
    console.log(acceptance)
    console.log(getUser)

    usersSignedUp++;

    return res.status(201).json({ message: "Sign up Successful. Thank you very much for registering your account on our application. Enjoy your browsing on our attendees!" });
  }
  catch (err) {
    console.error(err);
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Your email already exist. You can use your another email accounts for our contact of you" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
});


export default route;
