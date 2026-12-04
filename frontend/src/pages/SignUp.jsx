import { Link } from "react-router";
import { useState, useRef } from "react";
import s from "../css/pages/signUp.module.css";
import EyeBtn from "../components/EyeBtn.jsx";
import { DialogBox } from "../components/MsgBox.jsx";

function LetterOfPass({ flag }) {
  if (!flag) return <small>Your password is too short. Please enter your password at least 8 characters above only</small>             
  return <small>Password and Confirm password are not match. Please match your passwords to proceed registration</small>             
}

function SignUp() {
  
  //VARIABLES
  const [ loadButton, setLoadButton ] = useState(false);
  const [ username, setUsername ] = useState("");
  const [ email, setEmail ] = useState("");
  const [ course, setCourse ] = useState("");
  const [ password, setPassword ] = useState("");
  const [ conPass, setConPass ] = useState("");
  const [ checked, setChecked ] = useState(false);
    
  const [ hidePass, setHidePass ] = useState(true);
  const [ conHidePass, setConHidePass ] = useState(true);

  const [ msgTitle, setMsgTitle ] = useState("");
  const [ msgMessage, setMsgMessage ] = useState("");
  const [ okay, setOkay ] = useState(false);
  const [ showMsg, setShowMsg ] = useState(false);

  const disabledBtn = !username || !email || !course || password.length < 8 || password !== conPass || !checked;

  const inpRef = useRef(null); 

  const url = import.meta.env.VITE_URL;
    
  //FUNCTIONS
  async function submitForm(e) {
    e.preventDefault();
    inpRef.current.blur();
    setLoadButton(true);
    try {
      const res = await fetch(url + "/api/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, course, password, acceptance: checked }),
        credentials: "include"
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setShowMsg(true);
      setMsgTitle("Sign up Successful");
      setMsgMessage(data.message);
      setOkay(true);
    }
    catch (err) {
      setShowMsg(true);
      setMsgTitle("Sign up Failed");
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

        <h2>Sign up</h2>

        <div className={s.fieldContainer}>
          <p className={s.paragraph}>Information</p>

          <div className={s.inputField}>
            <label htmlFor="username">Username</label>
            <input ref={inpRef} type="text" value={username} onChange={(e) => setUsername(e.target.value)} id="username" placeholder="Enter your username" autoComplete="username" required />
          </div>

          <div className={s.inputField}>
            <label htmlFor="email">Email Address</label>
            <input ref={inpRef} type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" autoComplete="email" required />
          </div>

          <div className={s.inputField}>
            <label htmlFor="course">Course</label>
            <select id="course" value={course} onChange={(e) => setCourse(e.target.value)} required>
              <option value="">- Select -</option>
              <option value="BSIT">BSIT</option>
              <option value="BSIS">BSIS</option>
              <option value="BSCS">BSCS</option>
              <option value="others">Others</option>
            </select>
          </div>
        </div>

        <div className={s.fieldContainer}>
          <p className={s.paragraph}>Password</p>
          
          <div className={s.inputField}>
            <label htmlFor="password">New Password</label>
            <input ref={inpRef} type={!hidePass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} id="password" placeholder="Create your new Password" autoComplete="new-password" required />
            <EyeBtn btnCB={() => hidePass ? setHidePass(false) : setHidePass(true)} show={hidePass} />
          </div>

          <div className={s.inputField}>
            <label htmlFor="conPassword">Confirm Password</label>
            <input ref={inpRef} type={!conHidePass ? "text" : "password"} value={conPass} onChange={(e) => setConPass(e.target.value)} id="conPassword" placeholder="Confirm your Password" autoComplete="new-password" required />
            <EyeBtn btnCB={() => conHidePass ? setConHidePass(false) : setConHidePass(true)} show={conHidePass} />
          </div>

          {
            (password !== conPass || password.length < 8 && password.length !== 0) &&
            <div className={s.warning}>
              <b>Note</b> 
              <LetterOfPass flag={password !== conPass} />
            </div>
          }
          
        </div>

        <label htmlFor="agree" style={{
          display: "flex",
          alignItems: "start",
          gap: "4px"
        }}>
          <input id="agree" type="checkbox" onChange={(e) => setChecked(e.target.checked)} style={{marginTop: "4px"}} />
          <span>
            I agree to the Terms of Service and Privacy Policy
          </span>
        </label>

        <button type="submit" className={[loadButton && s.activate, disabledBtn && s.lowOpacity].filter(Boolean).join(" ")} disabled={loadButton || disabledBtn}>
          {!loadButton ? "Sign up" : (<><span className={s.loadingSpinner}></span><span>Signing up</span></>)}
        </button>

        <p>Already have an account? <Link to="/sign-in">Sign in</Link></p>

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

export default SignUp;

/*
<button type="submit" className={`${loadButton && s.activate} ${disabledBtn && s.lowOpacity}`} disabled={loadButton || disabledBtn}>
          {!loadButton ? "Sign up" : (<><span className={s.loadingSpinner}></span><span>Signing up</span></>)}
        </button>

        <small>Password and Confirm password do not match. Please match your passwords to proceed registration</small>             
        */