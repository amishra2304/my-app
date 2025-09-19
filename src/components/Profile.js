
import profilePic from "../assets/Profile.jpeg"; // adjust path if needed
import "./Profile.css"; // import the CSS

export default function Profile() {
  const user = {
    name: "Ayush",
    avatar: profilePic,
    imageSize: 180
  };

  return (
    <div>
      <h2>{user.name}</h2>
      <img className="avatar" src={user.avatar} alt={user.name}   style={{
          width: user.imageSize,
          height: user.imageSize
        }} />
    </div>
  );
}
