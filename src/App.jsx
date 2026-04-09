// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CharacterList from './pages/CharacterList';
import Endings from './pages/Endings';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* ⭐ 헤더에 네비게이션 바(메뉴) 추가 ⭐ */}
        <header className="main-header">
          {/* 타이틀 누르면 메인 홈으로 이동 */}
          <Link to="/" className="logo-link">
            <h2>ABYSS CHRONICLES</h2>
          </Link>

          {/* 이동 메뉴들 */}
          <nav className="nav-menu">
            <Link to="/characters" className="nav-link">용사 파티</Link>
            <Link to="/endings" className="nav-link">운명의 기록</Link>
            {/* 나중에 '생존의 법칙(룰)' 페이지 만들면 여기다 추가해라 */}
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/characters" element={<CharacterList />} />
            <Route path="/endings" element={<Endings />} />
          </Routes>
        </main>

        <footer className="main-footer">
          <p>이 세계에 자비는 존재하지 않는다. 모든 선택의 책임은 당신에게 있다.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;