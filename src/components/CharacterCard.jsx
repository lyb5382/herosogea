// src/components/CharacterCard.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import './CharacterCard.css';

const CharacterCard = ({ character }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div className="card-container" onClick={() => setIsFlipped(!isFlipped)}>
            <motion.div
                className="card-inner"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            >
                {/* 앞면: 겉보기 성향 */}
                <div className="card-face card-front">
                    <div className="card-header">
                        <h2 className="char-name">{character.name}</h2>
                        <span className="char-class">{character.class}</span>
                        <div className="char-mbti">{character.mbti} • {character.enneagram}</div>
                    </div>

                    <div className="char-image-container">
                        {character.image ? (
                            <img src={character.image} alt={character.name} className="char-image" />
                        ) : (
                            <div className="char-image-placeholder">No Image</div>
                        )}
                    </div>

                    <p className="char-desc">{character.basic}</p>
                    <div className="flip-hint">클릭하여 이면 확인</div>
                </div>

                {/* ⭐⭐⭐ 뒷면: 숨겨진 내면 ⭐⭐⭐ */}
                <div className="card-face card-back">
                    {/* ⭐⭐ 뒷면 전용 배경 이미지 추가 ⭐⭐ */}
                    {character.image && (
                        <img src={character.image} alt="" className="back-bg-image" />
                    )}

                    <h2 className="char-name secret-title">숨겨진 내면</h2>
                    <p className="char-secret">{character.secret}</p>
                </div>
            </motion.div>
        </div>
    );
};

export default CharacterCard;