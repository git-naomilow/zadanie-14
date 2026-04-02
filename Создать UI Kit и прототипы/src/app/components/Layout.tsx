import { Outlet, NavLink } from 'react-router';

const FF = 'Inter Tight, sans-serif';

function TiltProofLogo() {
  return (
    <div className="flex items-center gap-2">
      <div
        style={{
          width: 30,
          height: 30,
          background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Pill icon */}
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <path d="M10.5 21a7.5 7.5 0 0 0 7.5-7.5V10.5a7.5 7.5 0 0 0-7.5 7.5V21Z" />
          <path d="M13.5 3a7.5 7.5 0 0 0-7.5 7.5v3a7.5 7.5 0 0 0 7.5-7.5V3Z" />
          <line x1="7" y1="17" x2="17" y2="7" />
        </svg>
      </div>
      <div>
        <div style={{ color: '#F1F1F1', fontSize: 15, fontWeight: 800, letterSpacing: 1.5, fontFamily: FF, lineHeight: 1 }}>
          TILTPROOF
        </div>
        <div style={{ color: '#A1A1A1', fontSize: 9, letterSpacing: 2, fontFamily: FF, lineHeight: 1.2 }}>
          CYBER-WELLNESS
        </div>
      </div>
    </div>
  );
}

export default function Layout() {
  const navItems = [
    { to: '/ui-kit', label: '🎨 UI Kit' },
    { to: '/wireframes', label: '✏️ Wireframes' },
    { to: '/prototype', label: '📱 Prototype' },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#080C14',
        fontFamily: FF,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <header
        style={{
          background: 'rgba(8,12,20,0.95)',
          borderBottom: '1px solid #232A38',
          backdropFilter: 'blur(16px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '0 24px',
        }}
      >
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <TiltProofLogo />

          {/* Nav Tabs */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  padding: '8px 20px',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: FF,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  background: isActive ? 'rgba(108,74,255,0.15)' : 'transparent',
                  color: isActive ? '#F1F1F1' : '#A1A1A1',
                  border: isActive ? '1px solid rgba(108,74,255,0.4)' : '1px solid transparent',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                padding: '4px 10px',
                borderRadius: 20,
                background: 'rgba(102,187,106,0.12)',
                border: '1px solid rgba(102,187,106,0.3)',
                color: '#66BB6A',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              v1.0 Design
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
    </div>
  );
}
