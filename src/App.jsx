import React from 'react';

import { Routes, Route } from "react-router-dom";

import LandingPage from './LandingPage/LandingPage';

import UploadIdea from './UploadIdea/UploadIdea';

//App function
function App() {

  return (
    <Routes>
      <Route path="/" element={<LandingPage />}/>
      <Route path='/upload-idea' element={<UploadIdea />} />
    </Routes>
  );
}

export default App