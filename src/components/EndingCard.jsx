// src/components/EndingCard.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock } from 'lucide-react';
import './EndingCard.css';

const EndingCard = ({ ending }) => {
    const [isUnlocked, setIsUnlocked] = useState(false);

    return (
        <div className="ending-card" onClick={() => setIsUnlocked(!isUnlocked)}>
            <AnimatePresence mode="wait">
                {!isUnlocked ? (
                    // 잠겨있는 상태 (실루엣 & 자물쇠)
                    <motion.div
                        key="locked"
                        className="card-content locked"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="lock-overlay">
                            <Lock size={48} color="var(--accent-gold)" />
                            <p>잠겨진 운명</p>
                        </div>
                        <h3 className="ending-title">{ending.title}</h3>
                    </motion.div>
                ) : (
                    // 해금된 상태 (개쩌는 일러스트 노출)
                    <motion.div
                        key="unlocked"
                        className="card-content unlocked"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <img src={ending.image} alt={ending.title} className="ending-img" />
                        <div className="info-overlay">
                            <h3 className="ending-title gold">{ending.title}</h3>
                            <p className="ending-hint">기록됨</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EndingCard;