import About from "./about";
import Contact from "./contact";

import profileImage from "../images/photo.png";
function ProfileCard() {
  return (
    <div className="card">
        <img
        src={profileImage}
        alt="profile"
        className="avatar"
      />
      <h2>Sruthi</h2>
      <p className="role">Software Developer</p>

  <About/>
  <Contact/>
    </div>
  );
}

export default ProfileCard;
