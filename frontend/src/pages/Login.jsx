import { Link } from "react-router";
import { useState, useRef } from "react";
import s from "../css/pages/login.module.css";
import EyeBtn from "../components/EyeBtn.jsx";
import { DialogBox } from "../components/MsgBox.jsx";

function Login() {

  //Declarations Area
  const [ email, setEmail ] = useState("");
  const [ password, setPassword ] = useState("");
  
  const [ loadButton, setLoadButton ] = useState(false);
  const [ showPass, setShowPass ] = useState(true);
  const [ showMsg, setShowMsg ] = useState(false);

  const [ msgTitle, setMsgTitle ] = useState("");
  const [ msgMessage, setMsgMessage ] = useState("");
  const [ okay, setOkay ] = useState(false);
    
  const inpRef = useRef(null);

  const url = import.meta.env.VITE_URL;
    
  //Functions Area
  async function submitForm(e) {
    e.preventDefault();

    setLoadButton(true);
    inpRef.current.blur();
    
    try {
      const res = await fetch(url + "/api/sign-in", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, password }),
        credentials: "include"
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setShowMsg(true);
      setMsgTitle("Sign in Successful");
      setMsgMessage(data.message + ". Thank you for signing-in!");
      setOkay(true);
    } 
    catch (err) {
      setShowMsg(true);
      setMsgTitle("Sign in Failed");
      setMsgMessage(err.message);
      setOkay(false);
    } 
    finally {
      setLoadButton(false);
    }
  }
  
  return (
    <div className={s.container}>
      <form onSubmit={submitForm}>

        <h2>Sign in</h2>

        <div className={s.inputField}>
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} ref={inpRef} placeholder="Enter your email address" autoComplete="email" required />
        </div>

        <div className={s.inputField}>
          <label htmlFor="password">Password</label>
          <input type={!showPass ? "text" : "password"} id="password" ref={inpRef} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required />
          <EyeBtn show={showPass} btnCB={() => showPass ? setShowPass(false) : setShowPass(true)} />
        </div>

        <div className={s.forgotPass}>
          <Link to="/forgot_password">Forgot Password?</Link>
        </div>
        
        <button className={loadButton && s.activate} type="submit">
          {!loadButton ? "Sign in" : (<><span className={s.loadingSpinner}></span><span>Signing in</span></>)}
        </button>

        <p>Don't have an account? <Link to="/sign-up">Sign up</Link></p>
        
      </form>
      {showMsg &&
        <DialogBox 
          title={msgTitle}
          message={msgMessage}
          ok={okay}
          closeCB={() => setShowMsg(false)}
        />
      }
    </div>
  );
}

export default Login;