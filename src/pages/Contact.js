import React ,{useState} from "react";
import Akkar from "../assets/Akkar.jpg";
import "../styles/Contact.css";

function Contact() {
  const [state, setState] = useState({ fname: "" ,email: "", message: "" });
  const [errors, setErrors] = useState({ fnameErr: "" ,emailErr: "", messageErr: "" });

  const handleChange = e =>{
    const name = e.target.name;
    const value = e.target.value;
    

    setState({ ...state, [name] : value });

  };
  const handleSubmit = e => {
    let valid = true;
    e.preventDefault();
    if(!state.fname){
      setErrors((e) => ({ ...e, fnameErr: "Required" }));
      valid = false;
    }

    if(!state.email){
      setErrors((e) => ({ ...e, emailErr: "Required" }));
      valid = false;
    }
    
    if(!state.message){
      setErrors((e) => ({ ...e, messageErr: "Required" }));
      valid = false;
    }
    if(valid)
      alert (JSON.stringify(state));
    /*setErrors({
  fnameErr: state.fname.trim() ? "" : "Required",
  emailErr: !state.email.trim()
    ? "Required"
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)
    ? ""
    : "Invalid email",
  messageErr: state.message.trim() ? "" : "Required",
}); */

  };

  return (
    <div className="contact">
      <div
        className="leftSide"
        style={{ backgroundImage: `url(${Akkar})` }}
      ></div>
      <div className="rightSide">
        <h1> Contact Us</h1>

        <form id="contact-form" >
          <label htmlFor="name">Full Name</label>
          <input name="fname" placeholder="Enter full name..." type="text" required   onChange={handleChange}/>
          <span className="err" role="alert">{errors.fnameErr}</span>
          <label htmlFor="email">Email</label>
          <input name="email" placeholder="Enter email..." type="email" required onChange={handleChange} />
          <span className="err" role="alert">{errors.emailErr}</span>
          <label htmlFor="message">Message</label>
          <textarea
            rows="6"
            placeholder="Enter message..."
            name="message"
            required onChange={handleChange}
          ></textarea>
          <span className="err" role="alert">{errors.messageErr}</span>
          <button type="submit" onClick = {handleSubmit}> Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;