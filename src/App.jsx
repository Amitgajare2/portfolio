import React from 'react';
import ScrollBorderRadius from './pages/ScrollBorderRadius';
import Marquee from './pages/Marquee';
import Footer from './component/Footer';
import Project from './pages/Project';
import Blog from './pages/Blog';
import Experience from './pages/Experience';
import Box from './pages/Box';
import Navbar from './component/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <ScrollBorderRadius />
      <Marquee />
      <Project />
      <Experience />
      <Blog />
      <Box />
      <Footer />
    </>
  );
}

export default App;
