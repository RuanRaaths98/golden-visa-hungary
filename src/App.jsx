import React from 'react'
import GoldenVisaLanding from './pages/Page2'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ThankYou from './pages/ThankYou'
import BlogPost from './components/BlogPost'
import BlogSection from './pages/Blogs'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GoldenVisaLanding />} />
          <Route path="/successfully-submitted" element={<ThankYou />} />
            <Route path="/blog/" element={<BlogSection />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App