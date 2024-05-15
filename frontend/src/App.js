import React from 'react'

import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import Adminogin from './pages/Adminlogin';
import Usersignin from './pages/Usersignin';
import Adminhome from './pages/Adminhome';
import Addroom from './pages/Addroom';
import Viewroom from './pages/Viewroom';
import Editroom from './pages/Editroom';
import Signup from './pages/Signup';
import Userhome from './pages/Userhome';
import Feedback from './pages/Feedback';
import Viewfeedback from './pages/Viewfeedback';
import Users from './pages/Users';
import Viewbooking from './pages/Viewbooking';
import Rooms from './pages/Rooms';
import Mybooking from './pages/Mybooking';
import Booknow from './pages/Booknow';
import Editbooking from './pages/Editbooking';
import PrivateRout from "./pages/PrivateRoute";
import PrivateRout2 from "./pages/PrivateRoute2";

function App() {
  return (
   <>
   <Routes>

   <Route element={<PrivateRout/>}>

                <Route path="/userhome" element={ <Userhome/>} />
                <Route path="/room" element={<Rooms/>}/>
                <Route path={"/mybooking"} element={<Mybooking/>}/>
                <Route path="/feedback" element={ <Feedback/>} />
                <Route path="/booknow/:id" element={<Booknow/>}/>
    </Route>


    <Route element={<PrivateRout2/>}>

                <Route path="/adminhome" element={<Adminhome/>}/>
                <Route path="/users" element={<Users/>}/>
                <Route path="/addroom" element={<Addroom/>}/>
                <Route path="/viewroom" element={<Viewroom/>}/>
                <Route path="/editroom/:id" element={<Editroom/>}/>
                <Route path={"/viewbooking"} element={<Viewbooking/>}/>
                <Route path={"/editbooking/:id"} element={<Editbooking/>}/>
                <Route path="/viewfeedback" element={<Viewfeedback/>}/>
    </Route>
   

            
                <Route path='/' element={<Home/>}/>
                <Route path='/adminlogin' element={<Adminogin/>}/>
                <Route path='/usersignin' element={<Usersignin/>}/>
                <Route path='/Signup' element={<Signup/>}/>
   </Routes>
   
   
   </>
  )
}

export default App
