import { motion, AnimatePresence } from 'motion/react';
import { usePrototype } from '../prototype/PrototypeContext';
import BottomNav from '../prototype/BottomNav';

const FF = 'Inter Tight, sans-serif';

const GAMES = [
  {
    id: 'valorant',
    name: 'Valorant',
    tag: 'Tactical FPS',
    gradient: 'linear-gradient(135deg, #FF4655 0%, #0F1923 100%)',
    borderColor: '#FF4655',
    courses: [
      'Психология тильта в Valorant',
      'Камбэк со счёта 4-11',
      'Без токсика: общение с командой',
      'Разбор ошибок без самобичевания',
      'Дыхание перед раундом',
    ],
  },
  {
    id: 'cs2',
    name: 'CS2',
    tag: 'Tactical FPS',
    gradient: 'linear-gradient(135deg, #F17A1A 0%, #1A2540 100%)',
    borderColor: '#F17A1A',
    courses: [
      'Управление стрессом после проигрыша',
      'Пауза как инструмент победы',
      'Micro-tilt: распознать и остановить',
      'Позитивная коммуникация в найме',
      'Разогрев без эго',
    ],
  },
  {
    id: 'dota2',
    name: 'Dota 2',
    tag: 'MOBA',
    gradient: 'linear-gradient(135deg, #C62828 0%, #0D1117 100%)',
    borderColor: '#C62828',
    courses: [
      'Тильт после 3-й катки подряд',
      'Роль, которая тебя успокаивает',
      'Стратегии выхода из состояния «автопилот»',
      'Токсичная игра vs осознанная игра',
      'Отдых между сессиями',
    ],
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    tag: 'Battle Royale',
    gradient: 'linear-gradient(135deg, #CD0000 0%, #1A0D00 100%)',
    borderColor: '#CD0000',
    courses: [
      'Принять поражение в Battle Royale',
      'Командный фокус без агрессии',
      'Перезагрузка после плохого стрима',
      'Контроль разочарования',
      'Ментальная подготовка перед матчем',
    ],
  },
];

function GameIcon({ id }: { id: string }) {
  if (id === 'valorant') {
    return (
      <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
        <path d="M4 32 L20 6 L36 32" stroke="#FF4655" strokeWidth="5" strokeLinecap="square" fill="none" />
        <path d="M12 32 L20 18 L28 32" fill="#FF4655" />
      </svg>
    );
  }
  if (id === 'cs2') {
    return (
      <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="#F17A1A" strokeWidth="3" fill="none" />
        <circle cx="20" cy="20" r="3" fill="#F17A1A" />
        <line x1="20" y1="6" x2="20" y2="14" stroke="#F17A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="26" x2="20" y2="34" stroke="#F17A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="6" y1="20" x2="14" y2="20" stroke="#F17A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="26" y1="20" x2="34" y2="20" stroke="#F17A1A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'dota2') {
    return (
      <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
        <path d="M20 4 L34 14 L34 28 L20 36 L6 28 L6 14 Z" stroke="#C62828" strokeWidth="3" fill="rgba(198,40,40,0.15)" />
        <path d="M13 20 L18 14 L18 26 Z" fill="#C62828" />
        <path d="M27 20 L22 14 L22 26 Z" fill="#C62828" />
      </svg>
    );
  }
  // apex
  return (
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
      <path d="M20 4 L36 34 L20 28 L4 34 Z" stroke="#CD0000" strokeWidth="2.5" fill="rgba(205,0,0,0.15)" strokeLinejoin="round" />
      <path d="M20 10 L30 30 L20 25 L10 30 Z" fill="#CD0000" />
    </svg>
  );
}

function CourseOverlay() {
  const { selectedGame, closeGame } = usePrototype();
  const game = GAMES.find(g => g.id === selectedGame);
  if (!game) return null;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 320 }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 50,
        background: '#080C14',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: FF,
      }}
    >
      {/* Overlay Header */}
      <div
        style={{
          padding: '16px 20px 12px',
          borderBottom: '1px solid #232A38',
          background: 'rgba(18,23,33,0.8)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: game.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GameIcon id={game.id} />
            </div>
            <div>
              <div style={{ color: '#F1F1F1', fontSize: 16, fontWeight: 700 }}>{game.name}</div>
              <div style={{ color: '#A1A1A1', fontSize: 11 }}>{game.tag} · {game.courses.length} курсов</div>
            </div>
          </div>
          <button
            onClick={closeGame}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid #232A38',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#A1A1A1',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Course List */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '16px 20px' }}>
        <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
          Курсы по психологии
        </div>
        <div className="flex flex-col gap-3">
          {game.courses.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                background: 'rgba(18,23,33,0.7)',
                border: `1px solid ${game.borderColor}25`,
                borderRadius: 14,
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: `${game.borderColor}20`,
                  border: `1px solid ${game.borderColor}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 14 }}>📖</span>
              </div>
              <div className="flex-1">
                <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 600 }}>{course}</div>
                <div style={{ color: '#A1A1A1', fontSize: 10, marginTop: 2 }}>
                  {3 + i} мин · Психология
                </div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A1A1A1" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function AcademyScreen() {
  const { openGame, selectedGame } = usePrototype();

  return (
    <div
      className="flex flex-col h-full relative"
      style={{ background: '#080C14', fontFamily: FF }}
    >
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: 'absolute', bottom: 80, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(108,74,255,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-10 pb-3 z-10">
        <div className="flex items-center gap-2">
          <div style={{ width: 26, height: 26, background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M10.5 21a7.5 7.5 0 0 0 7.5-7.5V10.5a7.5 7.5 0 0 0-7.5 7.5V21Z" />
              <path d="M13.5 3a7.5 7.5 0 0 0-7.5 7.5v3a7.5 7.5 0 0 0 7.5-7.5V3Z" />
              <line x1="7" y1="17" x2="17" y2="7" />
            </svg>
          </div>
          <span style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>TILTPROOF</span>
        </div>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', border: '2px solid #EF5350', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>
          ex
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-2 z-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: '#F1F1F1', fontSize: 22, fontWeight: 700, marginBottom: 4 }}
        >
          Academy
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          style={{ color: '#A1A1A1', fontSize: 13, marginBottom: 20 }}
        >
          Психология победы в играх
        </motion.p>

        {/* Game Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {GAMES.map((game, i) => (
            <motion.button
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              onClick={() => openGame(game.id)}
              style={{
                background: 'rgba(18,23,33,0.7)',
                border: `1px solid ${game.borderColor}30`,
                borderRadius: 18,
                overflow: 'hidden',
                cursor: 'pointer',
                textAlign: 'left',
                padding: 0,
                backdropFilter: 'blur(12px)',
                boxShadow: `0 4px 20px ${game.borderColor}12`,
              }}
            >
              {/* Card header gradient */}
              <div
                style={{
                  background: game.gradient,
                  height: 90,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)',
                  }}
                />
                <GameIcon id={game.id} />
              </div>
              {/* Card info */}
              <div style={{ padding: '10px 12px 12px' }}>
                <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 700, marginBottom: 2, fontFamily: FF }}>
                  {game.name}
                </div>
                <div style={{ color: '#A1A1A1', fontSize: 10, marginBottom: 8, fontFamily: FF }}>
                  {game.tag}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    background: 'linear-gradient(90deg, #6C4AFF, #21DFFF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: FF,
                  }}
                >
                  {game.courses.length} курсов →
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* More games */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 20, marginBottom: 12 }}
        >
          <button
            style={{
              background: 'none',
              border: 'none',
              color: '#A1A1A1',
              fontSize: 12,
              fontStyle: 'italic',
              fontFamily: FF,
              cursor: 'pointer',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
            }}
          >
            *ещё игры*
          </button>
        </motion.div>
      </div>

      <BottomNav />

      {/* Game Overlay */}
      <AnimatePresence>
        {selectedGame && <CourseOverlay />}
      </AnimatePresence>
    </div>
  );
}
