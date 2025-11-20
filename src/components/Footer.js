import React from 'react'
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import "../styles/Footer.css";
import {Link} from 'react-router-dom';

const Footer = () => {
  return (
   <div className="footer">
      <div className="socialMedia">
          <Link to="http://google.com" target='_blank'> 
        <InstagramIcon />
        </Link>
         <TwitterIcon /> <FacebookIcon /> <LinkedInIcon />
      </div>
      <p> &copy; 2025 Lebanese International University </p>
    </div>
  )
}

export default Footer
