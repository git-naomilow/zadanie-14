import { motion } from 'motion/react';
import { usePrototype } from '../prototype/PrototypeContext';
import BottomNav from '../prototype/BottomNav';

const emotionConfig = {
  zen: { color: '#66BB6A', label: 'Zen', sub: 'Спокоен, готов к победам', emoji: '😌', glow: 'rgba(102,187,106,0.3)' },
  aggressive: { color: '#EF5350', label: 'Aggressive', sub: 'Раздражен, есть риск тильта', emoji: '😤', glow: 'rgba(239,83,80,0.3)' },
  tilted: { color: '#BA68C8', label: 'Tilted', sub: 'Выгорание, апатия, автопилот', emoji: '😵', glow: 'rgba(186,104,200,0.3)' },
};

export default function DashboardScreen() {
  const { selectedEmotion, navigate } = usePrototype();
  const ec = emotionConfig[selectedEmotion || 'aggressive'];

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#080C14', fontFamily: 'Inter Tight, sans-serif' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: 'absolute',
            top: -60,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ec.glow} 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-10 pb-3 z-10">
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 26,
              height: 26,
              background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
              borderRadius: 7,
            }}
            className="flex items-center justify-center"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <span style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>
            TILTPROOF
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button style={{ color: '#A1A1A1' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
              border: `2px solid ${ec.color}`,
              boxShadow: `0 0 10px ${ec.glow}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            ex
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pb-2 z-10 flex flex-col gap-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 style={{ color: '#F1F1F1', fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>
            Привет, exteption!
          </h1>
          <p style={{ color: '#A1A1A1', fontSize: 13, marginTop: 4 }}>Готов к новой катке?</p>
        </motion.div>

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: `1px solid ${ec.color}40`,
            borderRadius: 16,
            padding: '14px 16px',
            backdropFilter: 'blur(12px)',
            boxShadow: `0 4px 20px ${ec.glow}`,
          }}
        >
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
            Текущее состояние
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: `rgba(${selectedEmotion === 'zen' ? '102,187,106' : selectedEmotion === 'tilted' ? '186,104,200' : '239,83,80'},0.15)`,
                border: `2px solid ${ec.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}
            >
              {ec.emoji}
            </div>
            <div>
              <div style={{ color: ec.color, fontSize: 15, fontWeight: 700 }}>{ec.label}</div>
              <div style={{ color: '#A1A1A1', fontSize: 12 }}>{ec.sub}</div>
            </div>
          </div>
        </motion.div>

        {/* Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: '1px solid #232A38',
            borderRadius: 16,
            padding: '14px 16px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
            Прогресс сегодня
          </div>
          <div className="flex gap-6 mt-3">
            {[
              { label: 'Игры', value: '3', color: '#6C4AFF' },
              { label: 'Тильт', value: '1', color: '#EF5350' },
              { label: 'Победы', value: '2', color: '#66BB6A' },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center">
                <span style={{ color: s.color, fontSize: 22, fontWeight: 700 }}>{s.value}</span>
                <span style={{ color: '#A1A1A1', fontSize: 11 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Calendar shortcut */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          onClick={() => navigate('analytics', 'up')}
          className="flex items-center justify-between w-full rounded-2xl transition-all"
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: '1px solid #232A38',
            padding: '14px 16px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, rgba(108,74,255,0.2), rgba(33,223,255,0.2))',
                border: '1px solid rgba(108,74,255,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="url(#calGrad)" strokeWidth="2">
                <defs>
                  <linearGradient id="calGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6C4AFF" />
                    <stop offset="100%" stopColor="#21DFFF" />
                  </linearGradient>
                </defs>
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <span style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 600 }}>
              Календарь эмоций
            </span>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A1A1A1" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </motion.button>

        {/* Feed shortcut */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          onClick={() => navigate('feed', 'left')}
          className="flex items-center justify-between w-full rounded-2xl transition-all"
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: '1px solid #232A38',
            padding: '14px 16px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'rgba(239,83,80,0.1)',
                border: '1px solid rgba(239,83,80,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF5350" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <div className="text-left">
              <div style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 600 }}>Anti-Tilt Feed</div>
              <div style={{ color: '#A1A1A1', fontSize: 11 }}>Видео поддержки и психологии</div>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A1A1A1" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </motion.button>

        {/* Advice Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          style={{
            background: 'linear-gradient(135deg, rgba(108,74,255,0.15), rgba(33,223,255,0.08))',
            border: '1px solid rgba(108,74,255,0.3)',
            borderRadius: 16,
            padding: '14px 16px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-start gap-3">
            <div style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>💡</div>
            <div>
              <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                Совет дня
              </div>
              <div style={{ color: '#A1A1A1', fontSize: 12.5, lineHeight: 1.5 }}>
                Ты часто тильтуешь после 3-й катки — сделай перерыв! Пройди дыхательное упражнение.
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
