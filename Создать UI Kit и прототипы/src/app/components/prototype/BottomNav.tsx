import { usePrototype, Screen } from './PrototypeContext';

interface NavItem {
  id: Screen;
  label: string;
  icon: React.ReactNode;
}

function FireIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'url(#navGrad)' : '#A1A1A1'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="navGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6C4AFF" />
          <stop offset="100%" stopColor="#21DFFF" />
        </linearGradient>
      </defs>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.4 0 2.5-1.1 2.5-2.5 0-1.5-1.5-3-2.5-4-1 1-2.5 2.5-2.5 4z" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10c0-1.3-.3-2.6-.8-3.8C19.7 10 17 11.3 15 11c-2.5-.4-4-3.5-3-6z" />
    </svg>
  );
}

function GamepadIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'url(#navGrad2)' : '#A1A1A1'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="navGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6C4AFF" />
          <stop offset="100%" stopColor="#21DFFF" />
        </linearGradient>
      </defs>
      <line x1="6" y1="12" x2="10" y2="12" />
      <line x1="8" y1="10" x2="8" y2="14" />
      <circle cx="15" cy="12" r="1" fill={active ? '#21DFFF' : '#A1A1A1'} stroke="none" />
      <circle cx="17" cy="10" r="1" fill={active ? '#6C4AFF' : '#A1A1A1'} stroke="none" />
      <rect x="2" y="8" width="20" height="8" rx="4" />
    </svg>
  );
}

function GroupIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'url(#navGrad3)' : '#A1A1A1'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="navGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6C4AFF" />
          <stop offset="100%" stopColor="#21DFFF" />
        </linearGradient>
      </defs>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c0-4 2.7-6 6-6" />
      <circle cx="15" cy="7" r="3" />
      <path d="M15 14c3.3 0 6 2 6 6" />
      <path d="M9 14c1.8 0 3.3.6 4.5 1.5" />
    </svg>
  );
}

export default function BottomNav() {
  const { currentScreen, navigate } = usePrototype();

  const items = [
    { id: 'dashboard' as Screen, label: 'Anti-tilt', icon: (active: boolean) => <FireIcon active={active} /> },
    { id: 'academy' as Screen, label: 'Academy', icon: (active: boolean) => <GamepadIcon active={active} /> },
    { id: 'community' as Screen, label: 'Community', icon: (active: boolean) => <GroupIcon active={active} /> },
  ];

  const getDir = (target: Screen) => {
    const order: Screen[] = ['dashboard', 'feed', 'academy', 'community'];
    const currentIdx = order.indexOf(currentScreen);
    const targetIdx = order.indexOf(target);
    return targetIdx > currentIdx ? 'left' : 'right';
  };

  return (
    <div
      style={{
        background: 'rgba(8,12,20,0.95)',
        borderTop: '1px solid #232A38',
        backdropFilter: 'blur(12px)',
      }}
      className="flex items-center justify-around px-2 py-2"
    >
      {items.map(item => {
        const isActive = currentScreen === item.id ||
          (item.id === 'dashboard' && currentScreen === 'analytics') ||
          (item.id === 'dashboard' && currentScreen === 'feed');
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id, getDir(item.id))}
            className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl transition-all"
            style={{
              opacity: isActive ? 1 : 0.6,
            }}
          >
            {item.icon(isActive)}
            <span
              style={{
                fontSize: '10px',
                color: isActive ? '#F1F1F1' : '#A1A1A1',
                fontFamily: 'Inter Tight, sans-serif',
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
