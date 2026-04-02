import type { ReactNode, CSSProperties } from 'react';

const FF = 'Inter Tight, sans-serif';

// ─── Wireframe design tokens (sketch style) ───
const WF = {
  bg: '#F8F8F8',
  border: '#BBBBBB',
  card: '#EFEFEF',
  cardBorder: '#D0D0D0',
  text: '#333333',
  textLight: '#888888',
  btn: '#D8D8D8',
  btnBorder: '#AAAAAA',
  header: '#E8E8E8',
  active: '#555555',
};

function WFPhone({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      {/* Screen label */}
      <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 700, fontFamily: FF, letterSpacing: 0.5 }}>
        {title}
      </div>
      {/* Phone frame */}
      <div
        style={{
          width: 240,
          height: 490,
          borderRadius: 32,
          background: WF.bg,
          border: '2.5px solid #444',
          overflow: 'hidden',
          position: 'relative',
          flexShrink: 0,
          boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Notch */}
        <div style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 70, height: 14, background: '#444', borderRadius: 8, zIndex: 10 }} />

        {/* Status bar */}
        <div style={{ height: 30, background: WF.header, borderBottom: `1px solid ${WF.border}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 14px 4px', flexShrink: 0 }}>
          <span style={{ fontSize: 8, color: WF.textLight, fontFamily: FF }}>9:41</span>
          <div style={{ display: 'flex', gap: 3 }}>
            <div style={{ width: 10, height: 6, background: WF.textLight, borderRadius: 1 }} />
            <div style={{ width: 12, height: 6, background: WF.textLight, borderRadius: 1 }} />
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'hidden', fontFamily: FF }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function WFBox({ h = 36, mt = 8, label, style: s }: { h?: number; mt?: number; label?: string; style?: CSSProperties }) {
  return (
    <div style={{
      height: h,
      background: WF.card,
      border: `1px solid ${WF.cardBorder}`,
      borderRadius: 8,
      marginTop: mt,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...s,
    }}>
      {label && <span style={{ color: WF.textLight, fontSize: 9, fontFamily: FF }}>{label}</span>}
    </div>
  );
}

function WFBtn({ label, mt = 8 }: { label: string; mt?: number }) {
  return (
    <div style={{
      height: 34,
      background: WF.btn,
      border: `1px solid ${WF.btnBorder}`,
      borderRadius: 20,
      marginTop: mt,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <span style={{ color: WF.text, fontSize: 11, fontWeight: 600, fontFamily: FF }}>{label}</span>
    </div>
  );
}

function WFText({ text, size = 10, bold = false, color = WF.text, mt = 0 }: { text: string; size?: number; bold?: boolean; color?: string; mt?: number }) {
  return (
    <div style={{ marginTop: mt, color, fontSize: size, fontWeight: bold ? 700 : 400, fontFamily: FF, lineHeight: 1.3 }}>
      {text}
    </div>
  );
}

function WFDivider({ mt = 8 }: { mt?: number }) {
  return <div style={{ height: 1, background: WF.border, marginTop: mt }} />;
}

function WFNavBar({ active }: { active?: string }) {
  const items = ['Anti-tilt', 'Academy', 'Community'];
  return (
    <div style={{
      height: 44,
      borderTop: `1px solid ${WF.border}`,
      background: WF.header,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      flexShrink: 0,
    }}>
      {items.map(item => (
        <div key={item} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <div style={{ width: 18, height: 14, background: item === active ? WF.active : WF.cardBorder, borderRadius: 3 }} />
          <span style={{ fontSize: 7, color: item === active ? WF.active : WF.textLight, fontFamily: FF }}>{item}</span>
        </div>
      ))}
    </div>
  );
}

function WFHeader({ logo = true, avatar = false }: { logo?: boolean; avatar?: boolean }) {
  return (
    <div style={{ height: 36, background: WF.header, borderBottom: `1px solid ${WF.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', flexShrink: 0 }}>
      {logo && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 16, height: 16, background: WF.active, borderRadius: 4 }} />
          <span style={{ color: WF.text, fontSize: 9, fontWeight: 700, fontFamily: FF }}>chill pill</span>
        </div>
      )}
      {avatar && (
        <div style={{ width: 22, height: 22, background: WF.card, border: `1px solid ${WF.border}`, borderRadius: '50%' }} />
      )}
    </div>
  );
}

// ─── Screen 1: Check-in ───
function WFCheckIn() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo />
      <div style={{ flex: 1, padding: '12px 14px', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, background: WF.card, border: `1px solid ${WF.border}`, borderRadius: '50%', margin: '0 auto 6px' }} />
          <span style={{ color: WF.textLight, fontSize: 8, fontFamily: FF }}>логотип</span>
        </div>
        <WFText text="Как ты себя чувствуешь?" size={13} bold mt={4} />
        <WFDivider mt={8} />

        {[
          { emoji: '😌', name: 'Zen', desc: 'Спокоен, готов играть' },
          { emoji: '😤', name: 'Aggressive', desc: 'Раздражен, есть риск тильта' },
          { emoji: '😵', name: 'Tilted', desc: 'Уже выгорел / на автопилоте' },
        ].map((e, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 8,
              padding: '8px 10px',
              background: WF.card,
              border: `1px solid ${WF.cardBorder}`,
              borderRadius: 10,
            }}
          >
            <div style={{ width: 30, height: 30, background: WF.btn, border: `1px solid ${WF.border}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>
              {e.emoji}
            </div>
            <div>
              <div style={{ color: WF.text, fontSize: 10, fontWeight: 700, fontFamily: FF }}>{e.name}</div>
              <div style={{ color: WF.textLight, fontSize: 8, fontFamily: FF }}>{e.desc}</div>
            </div>
          </div>
        ))}

        <WFBtn label="Продолжить" mt={14} />
      </div>
    </div>
  );
}

// ─── Screen 2: Dashboard ───
function WFDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo avatar />
      <div style={{ flex: 1, padding: '10px 12px', overflow: 'hidden' }}>
        <WFText text="Привет, exteption!" size={15} bold />
        <WFDivider mt={8} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
          <span style={{ fontSize: 12 }}>😤</span>
          <WFText text="Текущее состояние: Aggressive" size={9} />
        </div>
        <WFDivider mt={8} />
        <WFText text="Сегодня" size={9} bold mt={6} />
        <div style={{ marginTop: 4, paddingLeft: 8 }}>
          <WFText text="• Игры: 3" size={8} />
          <WFText text="• Тильт: 1" size={8} mt={2} />
        </div>
        <WFDivider mt={8} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <WFText text="Календарь эмоций" size={9} />
          <span style={{ color: WF.textLight, fontSize: 10 }}>›</span>
        </div>
        <div style={{
          marginTop: 8,
          padding: 8,
          background: WF.card,
          border: `1px solid ${WF.cardBorder}`,
          borderRadius: 8,
        }}>
          <WFText text="Совет дня:" size={9} bold />
          <WFText text="Ты часто тильтуешь после 3-й катки — сделай перерыв!" size={8} color={WF.textLight} mt={3} />
        </div>
      </div>
      <WFNavBar active="Anti-tilt" />
    </div>
  );
}

// ─── Screen 3: Analytics ───
function WFAnalytics() {
  const dotColors = [0, 0, 0, 1, 2, 1, 2, 1, 1, 2, 2, 1, 2, 3, 1, 1, 1, 2, 1, 1, 2, 3, 1, 1, 1, 1, 1, 3, 1, 2, 1, 1, 1, 0, 0];
  const c = (v: number) => v === 1 ? '#CCC' : v === 2 ? '#AAA' : v === 3 ? '#BBB' : '#E5E5E5';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo avatar />
      <div style={{ flex: 1, padding: '10px 12px', overflow: 'hidden' }}>
        <WFText text="Календарь эмоций" size={13} bold />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginTop: 10 }}>
          {['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontSize: 7, color: WF.textLight, fontFamily: FF }}>{d}</div>
          ))}
          {dotColors.map((v, i) => (
            <div key={i} style={{ width: '100%', aspectRatio: '1', borderRadius: '50%', background: c(v), border: `0.5px solid ${WF.border}` }} />
          ))}
        </div>
        <WFDivider mt={10} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <div style={{ width: 14, height: 14, background: WF.card, border: `1px solid ${WF.border}`, borderRadius: 3 }} />
          <WFText text="Аналитика:" size={9} bold />
        </div>
        <div style={{ paddingLeft: 8, marginTop: 4 }}>
          <WFText text="• Тильты: 2" size={8} />
          <WFText text="• Спокойные дни: 12" size={8} mt={2} />
        </div>
        <WFDivider mt={8} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <div style={{ width: 14, height: 14, background: WF.card, border: `1px solid ${WF.border}`, borderRadius: '50%' }} />
          <WFText text="Рекомендации:" size={9} bold />
        </div>
        <div style={{ paddingLeft: 8, marginTop: 4 }}>
          <WFText text="• Бери перерывочные дни" size={8} />
          <WFText text="• Избегай 4-й катки подряд" size={8} mt={2} />
        </div>
      </div>
      <WFNavBar active="Anti-tilt" />
    </div>
  );
}

// ─── Screen 4: Feed ───
function WFFeed() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo avatar />
      <div style={{ display: 'flex', borderBottom: `1px solid ${WF.border}`, background: WF.header, flexShrink: 0 }}>
        {['Поддержка', 'Психология', 'Мотивация', 'Релакс'].map((tab, i) => (
          <div key={tab} style={{ flex: 1, padding: '5px 2px', textAlign: 'center', borderBottom: i === 0 ? '2px solid #555' : 'none' }}>
            <span style={{ fontSize: 7, color: i === 0 ? WF.active : WF.textLight, fontWeight: i === 0 ? 700 : 400, fontFamily: FF }}>{tab}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: '8px 12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {/* Waveform card */}
        <div style={{ padding: '8px 10px', background: WF.card, border: `1px solid ${WF.cardBorder}`, borderRadius: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 22, height: 22, background: WF.btn, borderRadius: '50%', border: `1px solid ${WF.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 0, height: 0, borderLeft: '6px solid #888', borderTop: '4px solid transparent', borderBottom: '4px solid transparent' }} />
            </div>
            <div style={{ flex: 1, height: 20, display: 'flex', alignItems: 'center', gap: 1 }}>
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} style={{ width: 2, height: `${30 + Math.random() * 70}%`, background: WF.btnBorder, borderRadius: 1 }} />
              ))}
            </div>
            <span style={{ fontSize: 8, color: WF.textLight }}>0:42</span>
          </div>
          <WFText text="Нажмите для расшифровки" size={8} color={WF.textLight} mt={4} />
        </div>

        {/* Video card 1 */}
        <div style={{ background: WF.card, border: `1px solid ${WF.cardBorder}`, borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ height: 70, background: '#DCDCDC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 0, height: 0, borderLeft: '14px solid #888', borderTop: '9px solid transparent', borderBottom: '9px solid transparent' }} />
          </div>
          <div style={{ padding: '5px 8px 7px' }}>
            <WFText text="посмотри это если ты в тильте" size={9} bold />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <div style={{ width: 14, height: 14, background: WF.btn, borderRadius: '50%' }} />
              <WFText text="Simon Kim" size={8} color={WF.textLight} />
              <span style={{ fontSize: 8, color: '#EF5350', marginLeft: 'auto' }}>🔴</span>
            </div>
          </div>
        </div>

        {/* Video card 2 (partial) */}
        <div style={{ background: WF.card, border: `1px solid ${WF.cardBorder}`, borderRadius: 8, overflow: 'hidden', flex: 1 }}>
          <div style={{ height: '100%', background: '#DCDCDC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <WFText text="[видео]" size={8} color={WF.textLight} />
          </div>
        </div>
      </div>
      <WFNavBar active="Anti-tilt" />
    </div>
  );
}

// ─── Screen 5: Academy ───
function WFAcademy() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo avatar />
      <div style={{ flex: 1, padding: '10px 12px', overflow: 'hidden' }}>
        <WFText text="Academy" size={15} bold />
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          {[
            { name: 'Valorant', path: 'M4 20L12 4l8 16' },
            { name: 'CS2', path: 'M12 4a8 8 0 100 16 8 8 0 000-16z' },
            { name: 'Dota', path: 'M12 3l8 6v8l-8 5-8-5V9z' },
          ].map(g => (
            <div key={g.name} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 50, height: 50, background: WF.card, border: `1px solid ${WF.cardBorder}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                  <path d={g.path} />
                </svg>
              </div>
              <WFText text={g.name} size={8} />
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <WFText text="*еще игры*" size={9} color={WF.textLight} />
        </div>
      </div>
      <WFNavBar active="Academy" />
    </div>
  );
}

// ��── Screen 6: Community ───
function WFCommunity() {
  const msgs = [
    { user: 'zxcursedmaks', text: 'кто в доту ??????', indicator: '😤' },
    { user: 'Syntari', text: 'ребят, займитесь собой, сходите в зал...', indicator: '😵' },
    { user: 'exteption', text: 'пошел #####', indicator: '😤', isMe: true },
    { user: 'WPS Office', text: 'Сообщения удаляются через 24 часа...', indicator: '🔵' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <WFHeader logo avatar />
      <div style={{ padding: '8px 12px 4px', flexShrink: 0 }}>
        <WFText text="Community" size={14} bold />
      </div>
      <div style={{ display: 'flex', borderBottom: `1px solid ${WF.border}`, background: WF.header, flexShrink: 0, padding: '0 12px' }}>
        {['Vent Room', 'LFM', 'Игровой чат'].map((tab, i) => (
          <div key={tab} style={{ padding: '5px 6px', borderBottom: i === 0 ? '2px solid #555' : 'none' }}>
            <span style={{ fontSize: 8, color: i === 0 ? WF.active : WF.textLight, fontWeight: i === 0 ? 700 : 400, fontFamily: FF }}>{tab}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: '6px 12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {msgs.map((m, i) => (
          <div
            key={i}
            style={{
              padding: '5px 8px',
              background: m.isMe ? '#E0E0E0' : WF.card,
              border: `1px solid ${WF.cardBorder}`,
              borderRadius: 8,
              marginLeft: m.isMe ? 20 : 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
              <span style={{ fontSize: 9 }}>{m.indicator}</span>
              <WFText text={m.user} size={8} bold />
            </div>
            <WFText text={m.text} size={8} color={WF.textLight} />
          </div>
        ))}
      </div>
      {/* Input bar */}
      <div style={{ padding: '6px 10px', borderTop: `1px solid ${WF.border}`, background: WF.header, display: 'flex', gap: 6, flexShrink: 0 }}>
        <div style={{ flex: 1, height: 26, background: WF.bg, border: `1px solid ${WF.cardBorder}`, borderRadius: 20, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
          <span style={{ color: WF.textLight, fontSize: 8, fontFamily: FF }}>Сообщение...</span>
        </div>
        <div style={{ width: 26, height: 26, background: WF.btn, border: `1px solid ${WF.btnBorder}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </div>
      </div>
      <WFNavBar active="Community" />
    </div>
  );
}

const WIREFRAMES = [
  { id: 1, label: 'Screen 1 — Check-in', component: <WFCheckIn /> },
  { id: 2, label: 'Screen 2 — Dashboard', component: <WFDashboard /> },
  { id: 3, label: 'Screen 3 — Analytics', component: <WFAnalytics /> },
  { id: 4, label: 'Screen 4 — Feed', component: <WFFeed /> },
  { id: 5, label: 'Screen 5 — Academy', component: <WFAcademy /> },
  { id: 6, label: 'Screen 6 — Community', component: <WFCommunity /> },
];

export default function WireframesPage() {
  return (
    <div
      style={{
        minHeight: '100%',
        padding: '36px 32px 48px',
        fontFamily: FF,
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 36, maxWidth: 800 }}>
        <h2 style={{ color: '#F1F1F1', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          Low-Fidelity Wireframes
        </h2>
        <p style={{ color: '#A1A1A1', fontSize: 14, lineHeight: 1.6 }}>
          Черновые прототипы (Lo-Fi) всех 6 экранов приложения TiltProof. Отображают архитектуру интерфейса, расположение элементов и структуру контента без финального визуального стиля.
        </p>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 20, marginTop: 16, flexWrap: 'wrap' }}>
          {[
            { color: '#D8D8D8', label: 'Кнопка / действие' },
            { color: '#EFEFEF', label: 'Карточка / блок' },
            { color: '#DCDCDC', label: 'Медиа-контент' },
            { color: '#555', label: 'Активный элемент' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 14, background: l.color, border: '1px solid #AAAAAA', borderRadius: 3 }} />
              <span style={{ color: '#A1A1A1', fontSize: 11 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Flow arrows annotation */}
      <div
        style={{
          background: 'rgba(18,23,33,0.5)',
          border: '1px solid #232A38',
          borderRadius: 14,
          padding: '12px 20px',
          marginBottom: 32,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        <span style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 0.5 }}>User Flow:</span>
        {[
          'Check-in → Dashboard',
          'Dashboard → Analytics',
          'Dashboard → Feed',
          'Dashboard → Academy',
          'Dashboard → Community',
        ].map((f, i) => (
          <span key={i} style={{ color: '#6C4AFF', fontSize: 11 }}>
            {i > 0 && <span style={{ color: '#232A38', marginRight: 24 }}>|</span>}
            {f}
          </span>
        ))}
      </div>

      {/* Wireframe grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 40,
          maxWidth: 1400,
        }}
      >
        {WIREFRAMES.map(wf => (
          <div key={wf.id} style={{ display: 'flex', justifyContent: 'center' }}>
            <WFPhone title={wf.label}>
              {wf.component}
            </WFPhone>
          </div>
        ))}
      </div>

      {/* Annotations */}
      <div style={{ marginTop: 48, maxWidth: 800 }}>
        <h3 style={{ color: '#F1F1F1', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
          Аннотации
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
          {[
            { screen: 'Check-in', note: 'Максимально крупные кнопки выбора эмоции — удобно при стрессе. Один экран, одно действие.' },
            { screen: 'Dashboard', note: 'Быстрый обзор состояния, прогресс за день, персонализированный совет. Переход к аналитике.' },
            { screen: 'Analytics', note: 'Цветовая сетка-календарь для паттернов. Виджеты аналитики с конкретными данными.' },
            { screen: 'Feed', note: 'Вертикальная лента контента по вкладкам. Видео + аудио форматы. Адаптируется к состоянию.' },
            { screen: 'Academy', note: 'Игровой хаб с картами дисциплин. Tap → список курсов с оверлеем.' },
            { screen: 'Community', note: 'Vent Room + LFM + Игровой чат. Анонимный выпуск пара. Zen-фильтр для команд.' },
          ].map(a => (
            <div
              key={a.screen}
              style={{
                background: 'rgba(18,23,33,0.5)',
                border: '1px solid #232A38',
                borderRadius: 12,
                padding: '12px 14px',
              }}
            >
              <div style={{ color: '#F1F1F1', fontSize: 12, fontWeight: 700, marginBottom: 6, fontFamily: FF }}>
                {a.screen}
              </div>
              <div style={{ color: '#A1A1A1', fontSize: 12, lineHeight: 1.5, fontFamily: FF }}>
                {a.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}