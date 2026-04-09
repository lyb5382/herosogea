// src/pages/Home.jsx
import { motion } from 'framer-motion';
import { Flame, Swords } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();
    return (
        <div className="home-wrapper">
            <motion.div
                className="intro-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
            >
                <div className="icon-container">
                    <Flame size={40} className="theme-icon" />
                    <Swords size={40} className="theme-icon crossed" />
                </div>

                {/* 대놓고 협박하는 문구 삭제, 서늘한 은유 떡칠 */}
                <h1 className="main-title">신들이 눈을 감은 시대.</h1>
                <p className="sub-description">
                    무심코 내디딘 걸음 하나가 누군가의 묘비가 될지니.<br />
                    그림자 속에 도사린 심연은 당신의 아주 작은 오만조차 놓치지 않을 것입니다.<br />
                    스스로 재가 될 것인가, 아니면 어둠을 태우는 불꽃이 될 것인가.
                </p>

                <motion.button
                    className="start-btn"
                    whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 15px rgba(232, 201, 136, 0.4)",
                        borderColor: "var(--accent-gold)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/characters')}
                >
                    심연으로 발걸음 내딛기
                </motion.button>
            </motion.div>
        </div>
    );
};

export default Home;