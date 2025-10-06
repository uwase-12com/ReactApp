
// import { Link , Outlet} from 'react-router-dom'

// const Dashboard = () => {
  
//   return (
//   <div>
//        <nav>
//         <Link to="setting">Setting</Link> 
//         <Link to="profile">Profile</Link>
//          <Link to="counter">Counter</Link>
//       </nav>
//       <Outlet />
//     </div>
//   );
// }

// export default Dashboard
import { useState, useEffect } from "react";

function Dashboard() {
  const [username, setUsername] = useState("");

  // Load username from localStorage when page loads
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
      setUsername(storedUser);
    }
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard</h2>
      {username ? (
        <p>Welcome, <strong>{username}</strong> 🎉</p>
      ) : (
        <p>No user found. Please login first.</p>
      )}
    </div>
  );
}

export default Dashboard;


