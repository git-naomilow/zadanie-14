import { useRef } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PrototypeProvider, usePrototype, Screen, TransitionDir } from './prototype/PrototypeContext';
import CheckInScreen from './screens/CheckInScreen';
import DashboardScreen from './screens/DashboardScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import FeedScreen from './screens/FeedScreen';
import AcademyScreen from './screens/AcademyScreen';
import CommunityScreen from './screens/CommunityScreen';

const FF = 'Inter Tight, sans-serif';

const SCREEN_LABELS: Record<Screen, string> = {
  checkin: 'Check-in',
  dashboard: 'Dashboard',
  analytics: 'Analytics',
  feed: 'Feed',
  academy: 'Academy',
  community: 'Community',
};

const SCREENS: Screen[] = ['checkin', 'dashboard', 'analytics', 'feed', 'academy', 'community'];

const SCREEN_COMPONENTS: Record<Screen, ComponentType> = {
  checkin: CheckInScreen,
  dashboard: DashboardScreen,
  analytics: AnalyticsScreen,
  feed: FeedScreen,
  academy: AcademyScreen,
  community: CommunityScreen,
};

function ScreenWrapper({
  dir,
  children,
}: {
  dir: TransitionDir;
  children: ReactNode;
}) {
  const xIn = dir === 'left' ? '100%' : dir === 'right' ? '-100%' : 0;
  const yIn = dir === 'up' ? '100%' : dir === 'down' ? '-100%' : 0;
  const xOut = dir === 'left' ? '-20%' : dir === 'right' ? '20%' : 0;
  const yOut = dir === 'up' ? '-20%' : dir === 'down' ? '20%' : 0;
  const opacityIn = dir === 'fade' ? 0 : 1;

  return (
    <motion.div
      initial={{ x: xIn, y: yIn, opacity: opacityIn }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      exit={{ x: xOut, y: yOut, opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        borderRadius: 'inherit',
      }}
    >
      {children}
    </motion.div>
  );
}

function PhoneContent() {
  const { currentScreen, transitionDir } = usePrototype();
  const ScreenComponent = SCREEN_COMPONENTS[currentScreen];

  return (
    <AnimatePresence mode="wait">
      <ScreenWrapper key={currentScreen} dir={transitionDir}>
        <ScreenComponent />
      </ScreenWrapper>
    </AnimatePresence>
  );
}

function FlowPanel() {
  const { currentScreen, navigate } = usePrototype();

  const flows = [
    { from: 'checkin', to: 'dashboard', label: 'Выбор эмоции → Dashboard', dir: 'left' as TransitionDir },
    { from: 'dashboard', to: 'analytics', label: 'Календарь эмоций >', dir: 'up' as TransitionDir },
    { from: 'dashboard', to: 'feed', label: 'Anti-Tilt Feed', dir: 'left' as TransitionDir },
    { from: 'dashboard', to: 'checkin', label: '← Назад к Check-in', dir: 'right' as TransitionDir },
  ];

  return (
    <div
      style={{
        background: 'rgba(18,23,33,0.7)',
        border: '1px solid #232A38',
        borderRadius: 16,
        padding: '16px 20px',
        backdropFilter: 'blur(12px)',
        fontFamily: FF,
        maxWidth: 280,
        width: '100%',
      }}
    >
      <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>
        User Flow
      </div>
      <div className="flex flex-col gap-2">
        {flows.map((flow, i) => (
          <button
            key={i}
            onClick={() => navigate(flow.to as Screen, flow.dir)}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 10,
              padding: '8px 12px',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: currentScreen === flow.from ? '#66BB6A' : '#232A38',
                flexShrink: 0,
              }}
            />
            <span style={{ color: currentScreen === flow.from ? '#F1F1F1' : '#A1A1A1', fontSize: 11, fontFamily: FF }}>
              {flow.label}
            </span>
          </button>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #232A38', marginTop: 14, paddingTop: 14 }}>
        <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>
          Экраны
        </div>
        <div className="flex flex-col gap-1.5">
          {SCREENS.map(screen => (
            <button
              key={screen}
              onClick={() => navigate(screen, 'fade')}
              style={{
                background: currentScreen === screen ? 'rgba(108,74,255,0.15)' : 'transparent',
                border: currentScreen === screen ? '1px solid rgba(108,74,255,0.35)' : '1px solid transparent',
                borderRadius: 8,
                padding: '5px 10px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <span
                style={{
                  color: currentScreen === screen ? '#F1F1F1' : '#A1A1A1',
                  fontSize: 12,
                  fontFamily: FF,
                  fontWeight: currentScreen === screen ? 600 : 400,
                }}
              >
                {currentScreen === screen ? '▶ ' : ''}{SCREEN_LABELS[screen]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PrototypeInner() {
  const { currentScreen } = usePrototype();
  const statusBarRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        minHeight: '100%',
        padding: '32px 24px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
        fontFamily: FF,
      }}
    >
      {/* Page header */}
      <div style={{ textAlign: 'center', maxWidth: 600 }}>
        <h2 style={{ color: '#F1F1F1', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          Interactive Prototype
        </h2>
        <p style={{ color: '#A1A1A1', fontSize: 14 }}>
          Нажимай на элементы телефона для навигации. Сейчас открыт: <span style={{ color: '#21DFFF', fontWeight: 600 }}>{SCREEN_LABELS[currentScreen]}</span>
        </p>
      </div>

      {/* Main content: phone + panel */}
      <div className="flex items-start gap-10 flex-wrap justify-center">
        {/* Phone frame */}
        <div
          style={{
            width: 375,
            height: 780,
            borderRadius: 50,
            background: '#0A0A12',
            boxShadow: `
              0 0 0 1.5px #2A2A3A,
              0 0 0 3px #151520,
              0 30px 80px rgba(0,0,0,0.8),
              0 0 60px rgba(108,74,255,0.08),
              inset 0 0 0 1px rgba(255,255,255,0.04)
            `,
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {/* Side buttons */}
          <div
            style={{
              position: 'absolute',
              left: -4,
              top: 140,
              width: 4,
              height: 36,
              background: '#1A1A2A',
              borderRadius: '2px 0 0 2px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: -4,
              top: 190,
              width: 4,
              height: 60,
              background: '#1A1A2A',
              borderRadius: '2px 0 0 2px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: -4,
              top: 264,
              width: 4,
              height: 60,
              background: '#1A1A2A',
              borderRadius: '2px 0 0 2px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: -4,
              top: 190,
              width: 4,
              height: 80,
              background: '#1A1A2A',
              borderRadius: '0 2px 2px 0',
            }}
          />

          {/* Status bar */}
          <div
            ref={statusBarRef}
            style={{
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: 24,
              paddingRight: 20,
              background: 'rgba(8,12,20,0.95)',
              position: 'relative',
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <span style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 700, fontFamily: FF }}>9:41</span>
            {/* Dynamic island */}
            <div
              style={{
                position: 'absolute',
                top: 10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 120,
                height: 34,
                background: '#000',
                borderRadius: 20,
                zIndex: 20,
              }}
            />
            <div className="flex items-center gap-1.5">
              <svg width="14" height="10" viewBox="0 0 18 12" fill="#F1F1F1">
                <rect x="0" y="4" width="3" height="8" rx="1" opacity="0.4" />
                <rect x="5" y="3" width="3" height="9" rx="1" opacity="0.6" />
                <rect x="10" y="1" width="3" height="11" rx="1" opacity="0.8" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg width="14" height="10" viewBox="0 0 24 16" fill="none" stroke="#F1F1F1" strokeWidth="2">
                <path d="M1 8C4 4 8 2 12 2s8 2 11 6" opacity="0.3" />
                <path d="M4 10.5C6.5 7.5 9 6 12 6s5.5 1.5 8 4.5" opacity="0.6" />
                <path d="M7.5 13C9 11 10.5 10 12 10s3 1 4.5 3" />
                <circle cx="12" cy="15" r="1.5" fill="#F1F1F1" stroke="none" />
              </svg>
              <svg width="22" height="10" viewBox="0 0 28 12" fill="none">
                <rect x="0" y="1" width="24" height="10" rx="3" stroke="#F1F1F1" strokeWidth="1.5" />
                <rect x="1.5" y="2.5" width="17" height="7" rx="1.5" fill="#F1F1F1" />
                <path d="M25.5 4.5v3c.8-.4 1.5-1 1.5-1.5S26.3 4.9 25.5 4.5z" fill="#F1F1F1" />
              </svg>
            </div>
          </div>

          {/* Screen area */}
          <div
            style={{
              position: 'relative',
              height: 'calc(780px - 44px)',
              overflow: 'hidden',
              borderRadius: '0 0 50px 50px',
            }}
          >
            <PhoneContent />
          </div>
        </div>

        {/* Flow panel */}
        <FlowPanel />
      </div>

      {/* Screen indicators */}
      <div className="flex items-center gap-2">
        {SCREENS.map(screen => (
          <div
            key={screen}
            style={{
              width: currentScreen === screen ? 24 : 7,
              height: 7,
              borderRadius: 4,
              background: currentScreen === screen ? 'linear-gradient(90deg, #6C4AFF, #21DFFF)' : '#232A38',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>

      {/* Tips */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 700 }}>
        {[
          { icon: '👆', text: 'Выбери эмоцию → нажми Продолжить' },
          { icon: '📅', text: 'Нажми "Календарь эмоций" в Dashboard' },
          { icon: '🎮', text: 'Открой карточку игры в Academy' },
          { icon: '💬', text: 'Напиши в Vent Room в Community' },
        ].map((tip, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              background: 'rgba(18,23,33,0.6)',
              border: '1px solid #232A38',
              borderRadius: 20,
            }}
          >
            <span style={{ fontSize: 14 }}>{tip.icon}</span>
            <span style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF }}>{tip.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PrototypePage() {
  return (
    <PrototypeProvider>
      <PrototypeInner />
    </PrototypeProvider>
  );
}