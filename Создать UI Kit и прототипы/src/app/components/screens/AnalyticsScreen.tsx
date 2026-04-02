import { motion } from 'motion/react';
import { usePrototype } from '../prototype/PrototypeContext';
import BottomNav from '../prototype/BottomNav';

const DAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

// Color dot grid: 0=empty, 1=zen(green), 2=aggressive(red), 3=tilted(purple)
const CALENDAR_DATA = [
  [0, 0, 0, 1, 2, 1, 2],
  [1, 1, 2, 2, 1, 2, 3],
  [1, 1, 1, 2, 1, 1, 2],
  [3, 1, 1, 1, 1, 1, 3],
  [1, 2, 1, 1, 1, 0, 0],
];

const DOT_COLORS: Record<number, string> = {
  0: '#232A38',
  1: '#66BB6A',
  2: '#EF5350',
  3: '#BA68C8',
};

const DOT_GLOW: Record<number, string> = {
  1: 'rgba(102,187,106,0.5)',
  2: 'rgba(239,83,80,0.5)',
  3: 'rgba(186,104,200,0.5)',
};

const widgets = [
  {
    icon: '🎮',
    title: 'Самый тильтовый момент',
    value: 'CS2 — после матча 3',
    accent: '#EF5350',
    delay: 0.1,
  },
  {
    icon: '👥',
    title: 'Топ тиммейт',
    value: 'Syntari • Zen 😌',
    accent: '#66BB6A',
    delay: 0.2,
  },
  {
    icon: '📊',
    title: 'Доминирующий статус',
    value: 'Zen — 75% времени',
    accent: '#6C4AFF',
    delay: 0.3,
    badge: '75%',
  },
];

export default function AnalyticsScreen() {
  const { navigate } = usePrototype();

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#080C14', fontFamily: 'Inter Tight, sans-serif' }}
    >
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: 'absolute', top: -40, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,74,255,0.1) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      </div>

      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-10 pb-3 z-10">
        <button onClick={() => navigate('dashboard', 'right')} style={{ color: '#A1A1A1' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>
        <h2 style={{ color: '#F1F1F1', fontSize: 20, fontWeight: 700 }}>Календарь эмоций</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-2 z-10 flex flex-col gap-5">
        {/* Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: '1px solid #232A38',
            borderRadius: 16,
            padding: 16,
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 4,
              marginBottom: 10,
            }}
          >
            {DAYS.map(d => (
              <div
                key={d}
                style={{
                  textAlign: 'center',
                  color: '#A1A1A1',
                  fontSize: 10,
                  fontWeight: 600,
                  padding: '2px 0',
                }}
              >
                {d}
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
            {CALENDAR_DATA.flat().map((val, i) => (
              <div
                key={i}
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: '50%',
                  background: DOT_COLORS[val],
                  boxShadow: val > 0 ? `0 0 6px ${DOT_GLOW[val]}` : 'none',
                }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-4 justify-center">
            {[
              { color: '#66BB6A', label: 'Zen' },
              { color: '#EF5350', label: 'Aggressive' },
              { color: '#BA68C8', label: 'Tilted' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color }} />
                <span style={{ color: '#A1A1A1', fontSize: 10 }}>{l.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats summary */}
        <div className="flex gap-3">
          {[
            { label: 'Тильты', value: '2', color: '#EF5350' },
            { label: 'Zen дней', value: '12', color: '#66BB6A' },
            { label: 'Игр сыграно', value: '18', color: '#6C4AFF' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i + 0.2, duration: 0.4 }}
              className="flex-1 rounded-2xl flex flex-col items-center py-3"
              style={{
                background: 'rgba(18,23,33,0.7)',
                border: '1px solid #232A38',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span style={{ color: s.color, fontSize: 22, fontWeight: 700 }}>{s.value}</span>
              <span style={{ color: '#A1A1A1', fontSize: 10 }}>{s.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Widgets */}
        {widgets.map((w) => (
          <motion.div
            key={w.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: w.delay + 0.3, duration: 0.4 }}
            style={{
              background: 'rgba(18,23,33,0.7)',
              border: `1px solid ${w.accent}30`,
              borderRadius: 16,
              padding: '14px 16px',
              backdropFilter: 'blur(12px)',
              boxShadow: `0 2px 16px ${w.accent}15`,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: `${w.accent}18`,
                  border: `1px solid ${w.accent}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {w.icon}
              </div>
              <div className="flex-1">
                <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  {w.title}
                </div>
                <div style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                  {w.value}
                </div>
              </div>
              {w.badge && (
                <div
                  style={{
                    padding: '4px 10px',
                    borderRadius: 20,
                    background: `${w.accent}20`,
                    color: w.accent,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {w.badge}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {/* Recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          style={{
            background: 'linear-gradient(135deg, rgba(108,74,255,0.12), rgba(33,223,255,0.06))',
            border: '1px solid rgba(108,74,255,0.25)',
            borderRadius: 16,
            padding: '14px 16px',
          }}
        >
          <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
            💡 Рекомендации
          </div>
          <div style={{ color: '#A1A1A1', fontSize: 12, lineHeight: 1.6 }}>
            • Бери перерывочные дни между сессиями<br />
            • Избегай 4-й катки подряд — риск тильта растёт<br />
            • Наибольший контроль по пятницам 🎉
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
