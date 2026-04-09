// src/pages/Endings.jsx
import EndingCard from '../components/EndingCard';
import './Endings.css';

// 이미지 import (경로랑 이름은 네 파일에 맞춰서 확인해라)
import imgEnding1 from '../assets/images/endings/ending_adventure.webp';
import imgEnding2 from '../assets/images/endings/ending_annihilation.webp';
import imgEnding3 from '../assets/images/endings/ending_hero_return.webp';
import imgEnding4 from '../assets/images/endings/ending_betrayal.webp';
import imgEnding5 from '../assets/images/endings/ending_king1.webp';
import imgEnding6 from '../assets/images/endings/ending_king2.webp';
import imgEnding7 from '../assets/images/endings/ending_marriage1.webp';
import imgEnding8 from '../assets/images/endings/ending_marriage2.webp';

const endingsData = [
    { id: 1, title: '모험 엔딩', image: imgEnding1 },
    { id: 2, title: '몰살 엔딩', image: imgEnding2 },
    { id: 3, title: '영웅 귀환', image: imgEnding3 },
    { id: 4, title: '토사구팽', image: imgEnding4 },
    { id: 5, title: '마왕이 되다 I', image: imgEnding5 },
    { id: 6, title: '마왕이 되다 II', image: imgEnding6 },
    { id: 7, title: '마왕과 결혼 I', image: imgEnding7 },
    { id: 8, title: '마왕과 결혼 II', image: imgEnding8 },
];

const Endings = () => {
    return (
        <div className="endings-wrapper">
            <div className="endings-header">
                <h1 className="endings-main-title">운명의 기록</h1>
                <p className="endings-sub">당신의 발자취가 남긴 여덟 갈래의 결말.</p>
            </div>

            <div className="endings-grid">
                {endingsData.map((ending) => (
                    <EndingCard key={ending.id} ending={ending} />
                ))}
            </div>
        </div>
    );
};

export default Endings;