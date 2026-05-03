import React, { createContext } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Hero from './landingPage/home/Hero';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StudentLoginPage from './landingPage/studentLogin/StudentLoginPage';
import FacultyLoginPage from './landingPage/facultyLogin/FacultyLoginPage';
import StudentSignupPage from './landingPage/studentLogin/StudentSignupPage';

//  Define AuthContext + AuthProvider HERE
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  return (
    <AuthContext.Provider value={{}}>
      {children}
    </AuthContext.Provider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/studentLogin' element={<StudentLoginPage/>} />
        <Route path='/studentSignup' element={<StudentSignupPage/>} />
        <Route path='/facultyLogin' element={<FacultyLoginPage/>} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);