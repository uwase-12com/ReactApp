// import React from 'react'
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "./Pages/Dashboard";
// import Setting from "./Pages/Setting";
// import Profile from "./Pages/Profile";
// import NotFound from "./Pages/NotFound"
// import Counter from './Pages/Counter';
// const App = () => {
//   return (
//     <div>
//       <nav>
//       <h1>hello guys</h1>
//       <Routes>
//         <Route path="/dashboard" element={<Dashboard />}>
//           <Route path="setting" element={<Setting />} />
//           <Route path="profile" element={<Profile />} />
//            <Route path='*' element={<NotFound />} />
//            <Route path='counter' element= {<Counter />}></Route>
           

//         </Route>
//       </Routes>
  
// </nav>
//     </div>
//   )
// }

// export default App

import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;

