import { useState } from 'react';
import { motion } from 'motion/react';
import { usePrototype, Emotion } from '../prototype/PrototypeContext';

const emotions: { id: Emotion; label: string; sub: string; color: string; glow: string; emoji: string }[] = [
  {
    id: 'zen',
    label: 'Zen',
    sub: 'Спокоен, готов играть',
    color: '#66BB6A',
    glow: 'rgba(102,187,106,0.4)',
    emoji: '😌',
  },
  {
    id: 'aggressive',
    label: 'Aggressive',
    sub: 'Раздражен, есть риск тильта',
    color: '#EF5350',
    glow: 'rgba(239,83,80,0.4)',
    emoji: '😤',
  },
  {
    id: 'tilted',
    label: 'Tilted',
    sub: 'Уже выгорел / на автопилоте',
    color: '#BA68C8',
    glow: 'rgba(186,104,200,0.4)',
    emoji: '😵',
  },
];

export default function CheckInScreen() {
  const { setEmotion, selectedEmotion, navigate } = usePrototype();
  const [localEmotion, setLocalEmotion] = useState<Emotion>(selectedEmotion);

  const handleSelect = (e: Emotion) => {
    setLocalEmotion(e);
    setEmotion(e);
  };

  const handleContinue = () => {
    if (!localEmotion) return;
    navigate('dashboard', 'left');
  };

  return (
    <div
      className="flex flex-col h-full relative overflow-hidden"
      style={{ background: '#080C14', fontFamily: 'Inter Tight, sans-serif' }}
    >
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: 280,
            height: 280,
            background: 'radial-gradient(circle, rgba(108,74,255,0.12) 0%, transparent 70%)',
            top: -80,
            left: -60,
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 200,
            height: 200,
            background: 'radial-gradient(circle, rgba(33,223,255,0.08) 0%, transparent 70%)',
            bottom: 100,
            right: -40,
            filter: 'blur(30px)',
          }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-center pt-10 pb-2 z-10">
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 28,
              height: 28,
              background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
              borderRadius: 8,
            }}
            className="flex items-center justify-center"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <span style={{ color: '#F1F1F1', fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>
            TILTPROOF
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="px-6 pt-8 pb-4 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{ color: '#F1F1F1', fontSize: 26, fontWeight: 700, lineHeight: 1.3 }}
        >
          Как ты себя чувствуешь?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ color: '#A1A1A1', fontSize: 14, marginTop: 4 }}
        >
          Выбери своё состояние перед игрой
        </motion.p>
      </div>

      {/* Emotion Buttons */}
      <div className="flex flex-col gap-3 px-5 flex-1 justify-center z-10" style={{ marginTop: -20 }}>
        {emotions.map((e, i) => {
          const isSelected = localEmotion === e.id;
          return (
            <motion.button
              key={e.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              onClick={() => handleSelect(e.id)}
              className="flex items-center gap-4 w-full text-left rounded-2xl transition-all"
              style={{
                padding: '16px 20px',
                background: isSelected
                  ? `rgba(${e.id === 'zen' ? '102,187,106' : e.id === 'aggressive' ? '239,83,80' : '186,104,200'},0.12)`
                  : 'rgba(18,23,33,0.7)',
                border: `1.5px solid ${isSelected ? e.color : '#232A38'}`,
                boxShadow: isSelected
                  ? `0 0 20px ${e.glow}, inset 0 0 10px ${e.glow}`
                  : 'none',
                backdropFilter: 'blur(12px)',
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: `rgba(${e.id === 'zen' ? '102,187,106' : e.id === 'aggressive' ? '239,83,80' : '186,104,200'},0.15)`,
                  border: `2px solid ${e.color}`,
                  boxShadow: isSelected ? `0 0 16px ${e.glow}` : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {e.emoji}
              </div>
              <div>
                <div style={{ color: e.color, fontSize: 16, fontWeight: 700 }}>{e.label}</div>
                <div style={{ color: '#A1A1A1', fontSize: 13, marginTop: 2 }}>{e.sub}</div>
              </div>
              {isSelected && (
                <div className="ml-auto">
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: e.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Continue Button */}
      <div className="px-5 pb-10 pt-6 z-10">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={handleContinue}
          disabled={!localEmotion}
          className="w-full rounded-3xl py-4 transition-all"
          style={{
            background: localEmotion
              ? 'linear-gradient(90deg, #6C4AFF, #21DFFF)'
              : 'rgba(255,255,255,0.06)',
            color: localEmotion ? '#fff' : '#A1A1A1',
            fontSize: 16,
            fontWeight: 700,
            fontFamily: 'Inter Tight, sans-serif',
            letterSpacing: 0.5,
            boxShadow: localEmotion ? '0 4px 24px rgba(108,74,255,0.4)' : 'none',
            border: 'none',
            cursor: localEmotion ? 'pointer' : 'not-allowed',
          }}
        >
          Продолжить
        </motion.button>
      </div>
    </div>
  );
}
