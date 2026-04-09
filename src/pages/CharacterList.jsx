// src/pages/CharacterList.jsx
import CharacterCard from '../components/CharacterCard';
import './CharacterList.css';

// 이미지 import (Vite 방식)
import imgNoctir from '../assets/images/noctir.webp';
import imgBerka from '../assets/images/berka.webp';
import imgEret from '../assets/images/eret.webp';
import imgSilen from '../assets/images/silen.webp';
import imgRavien from '../assets/images/ravien.webp';
import imgJeref from '../assets/images/jeref.webp';

const charactersData = [
    {
        id: 1,
        name: '녹티르',
        class: '워락 (Warlock)',
        mbti: 'ISTJ',
        enneagram: '8w9',
        image: imgNoctir,
        basic: '무표정이 디폴트인 과묵한 현실주의자. 이종족 차별에 타격감이 제로이며, 동료들이 뻘짓할 때마다 냉소적인 팩트 폭력과 잔소리를 쏟아낸다.',
        secret: '마족과 인간의 혼혈. 가족이 마왕군에 몰살당해 복수귀가 되었으나, 자신의 마족 힘에 잡아먹힐까 봐 끊임없이 갈등 중이다.'
    },
    {
        id: 2,
        name: '베르카',
        class: '바바리안 (Barbarian)',
        mbti: 'ESFP',
        enneagram: '2w8',
        image: imgBerka,
        basic: '파티의 분위기 메이커이자 긍정왕 전투광. 상처를 훈장으로 여기며, 애정 표현이 과격해 툭하면 동료들에게 헤드락을 건다.',
        secret: '작고 하찮은 동물만 보면 사족을 못 쓰고 사르르 녹아버리는 치명적인 갭모에를 숨기고 있다.'
    },
    {
        id: 3,
        name: '에레트',
        class: '클레릭 (Cleric)',
        mbti: 'ENFJ',
        enneagram: '1w2',
        image: imgEret,
        basic: '파티의 가사를 전담하는 다정한 실질적 엄마. 하지만 전투 시엔 온화한 얼굴로 적의 뚝배기를 깨며 "신의 품으로..."를 중얼거리는 맑은 눈의 광인이다.',
        secret: '숨 쉬듯 자연스럽게 남녀노소 안 가리고 유죄 플러팅을 날리지만, 본인은 그 사실을 전혀 자각하지 못한다.'
    },
    {
        id: 4,
        name: '실렌',
        class: '레인저 (Ranger)',
        mbti: 'INTJ',
        enneagram: '1w9',
        image: imgSilen,
        basic: '고결한 엘프 특유의 선민사상과 오만한 완벽주의자. 대화는 늘 필요한 말만 하며, 감정 기복 없는 건조한 어조로 재수 없게 정곡을 찌른다.',
        secret: '사실 지독한 자본주의자이자 짠돌이다. 돈 나갈 일이 생기면 표정 관리가 안 되지만 엘프의 품위를 위해 필사적으로 숨긴다.'
    },
    {
        id: 5,
        name: '라비엔',
        class: '소서러 (Sorcerer)',
        mbti: 'ENTP',
        enneagram: '7w6',
        image: imgRavien,
        basic: '눈치 박살 난 마이웨이 해맑은 또라이. 일상생활의 마법 낭비가 심해 야영지를 자주 박살 내며, 욕을 먹어도 타격감이 0%다.',
        secret: '어릴 때부터 마법 재능에 빠져 마법만 배운 탓에, 기본적인 상식과 세상 물정이 처참할 정도로 부족하다.'
    },
    {
        id: 6,
        name: '제레프',
        class: '마왕 (Demon King)',
        mbti: 'ENTJ',
        enneagram: '8w7',
        image: imgJeref,
        basic: '쾌락주의와 오만함의 결정체. 자신의 압도적인 힘에 대한 완벽한 확신을 가졌으며, 세상 모든 존재를 벌레 보듯 깔본다.',
        secret: '사실 너무 강해서 세상 만사가 지루해진 나머지, 심심풀이로 전쟁을 유발하고 있다.'
    }
];

const CharacterList = () => {
    return (
        <div className="roster-wrapper">
            <div className="roster-header">
                <h1 className="roster-title">어둠 속의 동료들</h1>
                <p className="roster-sub">등을 맡길 것인가, 고기방패로 쓸 것인가. 선택은 당신의 몫이다.</p>
            </div>

            <div className="card-grid">
                {charactersData.map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
            </div>
        </div>
    );
};

export default CharacterList;