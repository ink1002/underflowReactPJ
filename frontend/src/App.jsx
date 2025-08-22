import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import About from './pages/About';
import Songs from './pages/Songs';
import Concerts from './pages/Concerts';
import Archive from './pages/Archive';
import Contact from './pages/Contact';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import NET from 'vanta/dist/vanta.net.min';
import WAVES from 'vanta/dist/vanta.waves.min';
import FOG from 'vanta/dist/vanta.fog.min';
import GLOBE from 'vanta/dist/vanta.globe.min';
import RINGS from 'vanta/dist/vanta.rings.min';
import CELLS from 'vanta/dist/vanta.cells.min';



// 뒤로가기 버튼 컴포넌트
function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <button className="back-button" onClick={() => navigate(-1)}>
      ← Back
    </button>
  );
}

// 버튼 모음 컴포넌트
function NavigationButtons() {
  const navigate = useNavigate();
  return (
    <div className="menu">
      <button onClick={() => navigate('/about')}>about</button>
      <button onClick={() => navigate('/songs')}>songs</button>
      <button onClick={() => navigate('/concerts')}>concerts</button>
      <button onClick={() => navigate('/archive')}>archive</button>
      <button onClick={() => navigate('/contact')}>contact</button>
    </div>
  );
}

// 홈 화면
function Home() {
  return (
    <div className="home-container">
      <h1 className="hero-title">UNDERFLOW</h1>
      <NavigationButtons />
    </div>
  );
}

function App() {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

useEffect(() => {
  document.body.classList.add("vanta-active");

  vantaEffect.current = NET({
    el: vantaRef.current,
    THREE,
      color: 0x00838A,         // 선 색상 (Medium Blue)
      pointsColor: 0x00838A,   // 점 색상 (Fluorescent Pink)
      backgroundColor: 0x222222, // 검은 배경
      chaos: 7.0,              // 그물 변형 정도
      spacing: 5.0,           // 점과 점 사이 간격 ↑ (기본은 15~17 정도)
      size: 50.0,               // 점 크기 ↓
      maxDistance: 20.0,       // 선 연결 거리 ↓
      showDots: true,   

  // Vanta NET이 초기화된 후 점 색상 일부 변경
  points: [], // 내부 점 배열 추적용 (추가)
  onInit: function() {
    const points = this.particles || [];
    points.forEach((p) => {
      if (Math.random() < 0.2) { // 20% 확률
        p.color = new THREE.Color(0xf8f8f0); // 오프화이트
      }
    });
    this.points = points;
  }
  });

  return () => {
    vantaEffect.current?.destroy();
    document.body.classList.remove("vanta-active");
  };
}, []);

  return (
    <>
      {/* 배경 전체에 Vanta 효과 */}
      <div
        ref={vantaRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
        }}
      />

      {/* 터미널 UI */}
      <Router>
        <div className="terminal">
          <BackButton />
          <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/songs" element={<Songs />} />
          <Route path="/concerts" element={<Concerts />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/contact" element={<Contact />} />
         </Routes>
        </div>
      </Router>
    </>
  );
}
export default App;