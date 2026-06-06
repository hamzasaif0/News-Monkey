
import './App.css';

import React, {useState,setState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar'
const  App=(props)=> {
  const [progress,setProgress] = useState(0);
 
  const ssetProgress =(progress)=>{
    setProgress(progress);
  }

    // let {country,size,category}=props;
   
    return (
      
      <>
     
      <Navbar/>
      <LoadingBar
        color='#f11946'
        progress={progress}
        // onLoaderFinished={() => setProgress(0)}
      />
      
      <Router>
      <Routes>
      <Route path="/home" element={<News  setProgress={setProgress}country="us" size={6} category="general"/>} />
        <Route path="/business" element={<News setProgress={setProgress} country="us" size={6} category="business"/>} />
        <Route path="/entertainment" element={<News setProgress={setProgress} country="us" size={6} category="entertainment"/>} />
        <Route path="/general" element={<News setProgress={setProgress} country="us" size={6} category="general"/>} />
        <Route path="/health" element={<News setProgress={setProgress} country="us" size={6} category="health"/>} />
        <Route path="/science" element={<News setProgress={setProgress} country="us" size={6} category="science"/>} />
        <Route path="/sports" element={<News setProgress={setProgress} country="us" size={6} category="sports"/>} />
        <Route path="/technology" element={<News setProgress={setProgress} country="us" size={6} category="technology"/>} />
      
      
      
      </Routes>
    </Router>
      </>
    )
 
}
export default App
