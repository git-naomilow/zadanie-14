import { useState } from 'react';
import type { ReactNode } from 'react';

const FF = 'Inter Tight, sans-serif';

// ─── Section wrapper ───
function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 52 }}>
      <div style={{ marginBottom: 20, paddingBottom: 14, borderBottom: '1px solid #232A38' }}>
        <h3 style={{ color: '#F1F1F1', fontSize: 18, fontWeight: 700, fontFamily: FF, marginBottom: subtitle ? 4 : 0 }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{ color: '#A1A1A1', fontSize: 13, fontFamily: FF }}>{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}

// ─── 1. Colors ───
function ColorPalette() {
  const colors = [
    { name: 'Midnight Navy', hex: '#080C14', desc: 'Background', textColor: '#F1F1F1' },
    { name: 'Obsidian Glass', hex: '#121721', desc: 'Cards / Elements', textColor: '#F1F1F1' },
    { name: 'Border', hex: '#232A38', desc: 'Dividers / Borders', textColor: '#F1F1F1' },
    { name: 'Ghost White', hex: '#F1F1F1', desc: 'Text Primary', textColor: '#080C14' },
    { name: 'Steel Grey', hex: '#A1A1A1', desc: 'Text Secondary', textColor: '#080C14' },
  ];

  const gradients = [
    { name: 'Future Gradient', value: 'linear-gradient(90deg, #6C4AFF, #21DFFF)', hex: '#6C4AFF → #21DFFF', desc: 'Primary Accent' },
  ];

  const states = [
    { name: 'Zen', hex: '#66BB6A', desc: 'Calm / Ready to play', glow: 'rgba(102,187,106,0.4)' },
    { name: 'Aggressive', hex: '#EF5350', desc: 'Angry / Tilt risk', glow: 'rgba(239,83,80,0.4)' },
    { name: 'Tilted', hex: '#BA68C8', desc: 'Burnout / Autopilot', glow: 'rgba(186,104,200,0.4)' },
    { name: 'SOS', hex: '#FF1744', desc: 'Emergency action', glow: 'rgba(255,23,68,0.4)' },
  ];

  return (
    <Section title="Color Palette" subtitle="Strict Dark Mode — Cyber-Wellness aesthetic">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Base */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, fontFamily: FF }}>Base Colors</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {colors.map(c => (
              <div key={c.hex} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    width: 100,
                    height: 80,
                    background: c.hex,
                    borderRadius: 12,
                    border: '1px solid #232A38',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '8px',
                  }}
                >
                  <span style={{ color: c.textColor, fontSize: 9, fontFamily: FF, fontWeight: 600, opacity: 0.7 }}>{c.hex}</span>
                </div>
                <div style={{ color: '#F1F1F1', fontSize: 11, fontWeight: 600, fontFamily: FF }}>{c.name}</div>
                <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Gradient */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, fontFamily: FF }}>Primary Gradient</div>
          <div style={{ display: 'flex', gap: 12 }}>
            {gradients.map(g => (
              <div key={g.name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ width: 200, height: 80, background: g.value, borderRadius: 12, display: 'flex', alignItems: 'flex-end', padding: 8 }}>
                  <span style={{ color: 'white', fontSize: 9, fontFamily: FF, fontWeight: 600 }}>{g.hex}</span>
                </div>
                <div style={{ color: '#F1F1F1', fontSize: 11, fontWeight: 600, fontFamily: FF }}>{g.name}</div>
                <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{g.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* State colors */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, fontFamily: FF }}>State Colors</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {states.map(s => (
              <div key={s.hex} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    width: 110,
                    height: 80,
                    background: `${s.hex}22`,
                    borderRadius: 12,
                    border: `1px solid ${s.hex}55`,
                    boxShadow: `0 0 20px ${s.glow}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: s.hex }} />
                  <span style={{ color: s.hex, fontSize: 10, fontFamily: FF, fontWeight: 700 }}>{s.hex}</span>
                </div>
                <div style={{ color: '#F1F1F1', fontSize: 11, fontWeight: 600, fontFamily: FF }}>{s.name}</div>
                <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── 2. Typography ───
function Typography() {
  const types = [
    { label: 'H1 — Welcome Title', size: 28, weight: 700, color: '#F1F1F1', sample: 'Как ты себя чувствуешь?' },
    { label: 'H2 — Screen Title', size: 20, weight: 700, color: '#F1F1F1', sample: 'Календарь эмоций' },
    { label: 'H3 — Card Title', size: 16, weight: 500, color: '#F1F1F1', sample: 'Текущее состояние' },
    { label: 'Body — Regular', size: 14, weight: 400, color: '#A1A1A1', sample: 'Ты часто тильтуешь после 3-й катки — сделай перерыв!' },
    { label: 'Label — UI/Stats', size: 12, weight: 400, color: '#A1A1A1', sample: 'Anti-tilt · Academy · Community' },
    { label: 'Caption — Dates', size: 10, weight: 400, color: '#A1A1A1', sample: 'Сегодня · Игры: 3 · Тильт: 1' },
  ];

  return (
    <Section title="Typography" subtitle="Inter Tight — всё семейство от Caption до H1">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {types.map((t, i) => (
          <div
            key={i}
            style={{
              padding: '16px 20px',
              borderBottom: '1px solid #1A1F2E',
              display: 'flex',
              alignItems: 'baseline',
              gap: 24,
            }}
          >
            <div style={{ width: 160, flexShrink: 0 }}>
              <div style={{ color: '#6C4AFF', fontSize: 11, fontWeight: 600, fontFamily: FF, marginBottom: 2 }}>{t.label}</div>
              <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{t.size}pt · {t.weight === 700 ? 'Bold' : t.weight === 500 ? 'Medium' : 'Regular'}</div>
            </div>
            <div
              style={{
                color: t.color,
                fontSize: t.size,
                fontWeight: t.weight,
                fontFamily: FF,
                lineHeight: 1.3,
              }}
            >
              {t.sample}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── 3. Buttons ───
function Buttons() {
  const [activeEmotion, setActiveEmotion] = useState<string | null>(null);
  const [pulseActive, setPulseActive] = useState(false);

  return (
    <Section title="Buttons" subtitle="Primary, Emotion, SOS — все состояния">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Primary buttons */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14, fontFamily: FF }}>Primary Button</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            {[
              { label: 'Default', bg: 'linear-gradient(90deg, #6C4AFF, #21DFFF)', shadow: '0 4px 24px rgba(108,74,255,0.4)', color: '#fff' },
              { label: 'Disabled', bg: 'rgba(255,255,255,0.06)', shadow: 'none', color: '#A1A1A1' },
            ].map(b => (
              <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <button
                  style={{
                    padding: '14px 40px',
                    borderRadius: 24,
                    background: b.bg,
                    border: 'none',
                    color: b.color,
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: FF,
                    letterSpacing: 0.5,
                    boxShadow: b.shadow,
                    cursor: b.label === 'Disabled' ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Продолжить
                </button>
                <span style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Emotion buttons */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14, fontFamily: FF }}>Emotion Buttons</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {[
              { id: 'zen', label: 'Zen', sub: 'Спокоен, готов играть', color: '#66BB6A', glow: 'rgba(102,187,106,0.45)', emoji: '😌' },
              { id: 'aggressive', label: 'Aggressive', sub: 'Раздражен, есть риск тильта', color: '#EF5350', glow: 'rgba(239,83,80,0.45)', emoji: '😤' },
              { id: 'tilted', label: 'Tilted', sub: 'Уже выгорел / на автопилоте', color: '#BA68C8', glow: 'rgba(186,104,200,0.45)', emoji: '😵' },
            ].map(e => {
              const isActive = activeEmotion === e.id;
              return (
                <div key={e.id} style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                  <button
                    onClick={() => setActiveEmotion(isActive ? null : e.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '14px 20px',
                      width: 260,
                      background: isActive ? `rgba(${e.id === 'zen' ? '102,187,106' : e.id === 'aggressive' ? '239,83,80' : '186,104,200'},0.12)` : 'rgba(18,23,33,0.7)',
                      border: `1.5px solid ${isActive ? e.color : '#232A38'}`,
                      borderRadius: 18,
                      cursor: 'pointer',
                      boxShadow: isActive ? `0 0 24px ${e.glow}, inset 0 0 12px ${e.glow}` : 'none',
                      transition: 'all 0.25s',
                      transform: isActive ? 'scale(1.02)' : 'scale(1)',
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: `${e.color}18`,
                        border: `2px solid ${e.color}`,
                        boxShadow: isActive ? `0 0 20px ${e.glow}` : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 26,
                        flexShrink: 0,
                        transition: 'all 0.25s',
                      }}
                    >
                      {e.emoji}
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ color: e.color, fontSize: 15, fontWeight: 700, fontFamily: FF }}>{e.label}</div>
                      <div style={{ color: '#A1A1A1', fontSize: 12, marginTop: 2, fontFamily: FF }}>{e.sub}</div>
                    </div>
                  </button>
                  <span style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>
                    {isActive ? 'Selected' : 'Default — нажми'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* SOS button */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14, fontFamily: FF }}>SOS Button (PC Overlay)</div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setPulseActive(!pulseActive)}
              style={{
                width: 110,
                height: 110,
                borderRadius: '50%',
                background: 'rgba(255,23,68,0.12)',
                border: '2px solid #FF1744',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                animation: pulseActive ? 'none' : undefined,
                boxShadow: `0 0 ${pulseActive ? '40px' : '20px'} rgba(255,23,68,${pulseActive ? '0.6' : '0.3'}), 0 0 ${pulseActive ? '80px' : '40px'} rgba(255,23,68,${pulseActive ? '0.3' : '0.15'}), inset 0 0 20px rgba(255,23,68,0.1)`,
                transition: 'all 0.3s',
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF1744" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              <span style={{ color: '#FF1744', fontSize: 15, fontWeight: 800, fontFamily: FF, letterSpacing: 2 }}>SOS</span>
            </button>
            <div style={{ maxWidth: 300 }}>
              <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 600, fontFamily: FF, marginBottom: 6 }}>
                Alt + T → Overlay → SOS
              </div>
              <div style={{ color: '#A1A1A1', fontSize: 12, lineHeight: 1.6, fontFamily: FF }}>
                Пульсирующая красная подсветка в состоянии готовности. Одно нажатие → мгновенное видео поддержки или дыхательный тренажёр.
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── 4. Input Fields ───
function InputFields() {
  const [focused, setFocused] = useState<string | null>(null);
  const [searchVal, setSearchVal] = useState('');

  return (
    <Section title="Input Fields" subtitle="Text input, Search bar — все состояния">
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {/* Text inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 280 }}>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', fontFamily: FF }}>Text Input</div>

          {['default', 'focus', 'error'].map(state => (
            <div key={state} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <input
                placeholder="Сообщение..."
                onFocus={() => setFocused(state)}
                onBlur={() => setFocused(null)}
                style={{
                  background: 'rgba(18,23,33,0.8)',
                  border: state === 'error' ? '1px solid #EF5350' : (focused === state || state === 'focus') ? '1px solid rgba(108,74,255,0.6)' : '1px solid #232A38',
                  borderRadius: 14,
                  padding: '12px 16px',
                  color: '#F1F1F1',
                  fontSize: 14,
                  fontFamily: FF,
                  outline: 'none',
                  boxShadow: state === 'error' ? '0 0 0 2px rgba(239,83,80,0.15)' : (focused === state || state === 'focus') ? '0 0 0 2px rgba(108,74,255,0.15)' : 'none',
                  width: '100%',
                  transition: 'all 0.2s',
                }}
              />
              <span style={{ color: state === 'error' ? '#EF5350' : '#A1A1A1', fontSize: 10, fontFamily: FF, textTransform: 'capitalize' }}>
                {state === 'error' ? '⚠ Сообщение не может быть пустым' : state}
              </span>
            </div>
          ))}
        </div>

        {/* Search bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 280 }}>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', fontFamily: FF }}>Search Bar</div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A1A1A1" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              type="search"
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Поиск игр, курсов..."
              style={{
                background: 'rgba(18,23,33,0.8)',
                border: '1px solid #232A38',
                borderRadius: 22,
                padding: '11px 16px 11px 40px',
                color: '#F1F1F1',
                fontSize: 14,
                fontFamily: FF,
                outline: 'none',
                width: '100%',
              }}
            />
          </div>
          <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>Плавное расширение при фокусе, лупа слева</div>
        </div>
      </div>
    </Section>
  );
}

// ─── 5. Cards ───
function Cards() {
  return (
    <Section title="Cards (Glassmorphism)" subtitle="Academy Card, Player Card, Analytics Widget">
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Academy card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, fontFamily: FF }}>Academy Card</div>
          <div
            style={{
              width: 200,
              background: 'rgba(18,23,33,0.7)',
              border: '1px solid rgba(255,70,85,0.25)',
              borderRadius: 18,
              overflow: 'hidden',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 20px rgba(255,70,85,0.1)',
            }}
          >
            <div style={{ height: 100, background: 'linear-gradient(135deg, #FF4655 0%, #0F1923 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1), transparent 60%)' }} />
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M4 32 L20 6 L36 32" stroke="#FF4655" strokeWidth="5" strokeLinecap="square" />
                <path d="M12 32 L20 18 L28 32" fill="#FF4655" />
              </svg>
            </div>
            <div style={{ padding: '10px 14px 14px' }}>
              <div style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 700, fontFamily: FF }}>Valorant</div>
              <div style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF, marginBottom: 8 }}>Tactical FPS</div>
              <div style={{ fontSize: 10, fontWeight: 600, background: 'linear-gradient(90deg, #6C4AFF, #21DFFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: FF }}>
                5 курсов →
              </div>
            </div>
          </div>
        </div>

        {/* Player card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, fontFamily: FF }}>Player Card (Chat)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 220 }}>
            {[
              { user: 'zxcursedmaks', text: 'кто в доту ??????', emotion: 'aggressive', color: '#EF5350', label: 'Aggressive' },
              { user: 'Syntari', text: 'ребят, займитесь собой...', emotion: 'tilted', color: '#BA68C8', label: 'Tilted' },
            ].map(p => (
              <div
                key={p.user}
                style={{
                  background: 'rgba(18,23,33,0.7)',
                  border: `1px solid ${p.color}30`,
                  borderRadius: 14,
                  padding: '10px 12px',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${p.color}20`, border: `1.5px solid ${p.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color, fontSize: 10, fontWeight: 700, fontFamily: FF, flexShrink: 0 }}>
                    {p.user.slice(0, 2)}
                  </div>
                  <span style={{ color: p.color, fontSize: 12, fontWeight: 700, fontFamily: FF, flex: 1 }}>{p.user}</span>
                  <div style={{ padding: '2px 6px', borderRadius: 6, background: `${p.color}18`, color: p.color, fontSize: 9, fontWeight: 600, fontFamily: FF }}>{p.label}</div>
                </div>
                <p style={{ color: '#F1F1F1', fontSize: 12, lineHeight: 1.4, fontFamily: FF }}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics widget */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, fontFamily: FF }}>Analytics Widget</div>
          <div
            style={{
              width: 240,
              background: 'rgba(18,23,33,0.7)',
              border: '1px solid #232A38',
              borderRadius: 16,
              padding: '14px 16px',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 12, fontFamily: FF }}>Тильты по играм</div>
            {[
              { game: 'CS2', count: 5, max: 8, color: '#F17A1A' },
              { game: 'Dota 2', count: 3, max: 8, color: '#C62828' },
              { game: 'Valorant', count: 1, max: 8, color: '#FF4655' },
            ].map(bar => (
              <div key={bar.game} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: '#F1F1F1', fontSize: 12, fontFamily: FF }}>{bar.game}</span>
                  <span style={{ color: bar.color, fontSize: 12, fontWeight: 700, fontFamily: FF }}>{bar.count}</span>
                </div>
                <div style={{ height: 6, background: '#232A38', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(bar.count / bar.max) * 100}%`, background: bar.color, borderRadius: 3, transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, fontFamily: FF }}>Status Card</div>
          <div
            style={{
              width: 200,
              background: 'rgba(18,23,33,0.7)',
              border: '1px solid rgba(239,83,80,0.3)',
              borderRadius: 16,
              padding: '14px 16px',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 4px 20px rgba(239,83,80,0.12)',
            }}
          >
            <div style={{ color: '#A1A1A1', fontSize: 10, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10, fontFamily: FF }}>Текущее состояние</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(239,83,80,0.15)', border: '2px solid #EF5350', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>😤</div>
              <div>
                <div style={{ color: '#EF5350', fontSize: 14, fontWeight: 700, fontFamily: FF }}>Aggressive</div>
                <div style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF }}>Раздражен, есть риск тильта</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── 6. Icons ───
function Icons() {
  const navIcons = [
    {
      label: 'Anti-tilt',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#g1)" strokeWidth="2" strokeLinecap="round">
          <defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6C4AFF" /><stop offset="100%" stopColor="#21DFFF" /></linearGradient></defs>
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.4 0 2.5-1.1 2.5-2.5 0-1.5-1.5-3-2.5-4-1 1-2.5 2.5-2.5 4z" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10c0-1.3-.3-2.6-.8-3.8C19.7 10 17 11.3 15 11c-2.5-.4-4-3.5-3-6z" />
        </svg>
      ),
    },
    {
      label: 'Academy',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#g2)" strokeWidth="2" strokeLinecap="round">
          <defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6C4AFF" /><stop offset="100%" stopColor="#21DFFF" /></linearGradient></defs>
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="8" y1="10" x2="8" y2="14" />
          <circle cx="15" cy="12" r="1" fill="#21DFFF" stroke="none" />
          <circle cx="17" cy="10" r="1" fill="#6C4AFF" stroke="none" />
          <rect x="2" y="8" width="20" height="8" rx="4" />
        </svg>
      ),
    },
    {
      label: 'Community',
      svg: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#g3)" strokeWidth="2" strokeLinecap="round">
          <defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6C4AFF" /><stop offset="100%" stopColor="#21DFFF" /></linearGradient></defs>
          <circle cx="9" cy="7" r="3" />
          <path d="M3 20c0-4 2.7-6 6-6" />
          <circle cx="15" cy="7" r="3" />
          <path d="M15 14c3.3 0 6 2 6 6" />
          <path d="M9 14c1.8 0 3.3.6 4.5 1.5" />
        </svg>
      ),
    },
  ];

  const systemIcons = [
    { label: 'Support', emoji: '💙', path: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
    { label: 'Motivation', emoji: '⚡', path: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
    { label: 'Psychology', emoji: '🧠', path: 'M9.5 2A5.5 5.5 0 0 0 4 7.5c0 1.7.76 3.2 2 4.2V20h12v-8.3c1.24-1 2-2.5 2-4.2A5.5 5.5 0 0 0 14.5 2h-5z' },
    { label: 'Relax', emoji: '🌊', path: 'M2 8c2.5-2 5-2 7.5 0s5 2 7.5 0M2 16c2.5-2 5-2 7.5 0s5 2 7.5 0' },
    { label: 'Meditation', emoji: '🧘', path: 'M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 18c0-3 2-5 6-5s6 2 6 5' },
    { label: 'Focus', emoji: '🎯', path: 'M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zM12 8v4l3 3' },
  ];

  return (
    <Section title="Iconography" subtitle="Навигация + системные иконки — линейный стиль">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Nav icons */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14, fontFamily: FF }}>Navigation Icons (Bottom Bar)</div>
          <div style={{ display: 'flex', gap: 32 }}>
            {navIcons.map(icon => (
              <div key={icon.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(108,74,255,0.1)', border: '1px solid rgba(108,74,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {icon.svg}
                </div>
                <span style={{ color: '#F1F1F1', fontSize: 10, fontFamily: FF }}>{icon.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System icons */}
        <div>
          <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14, fontFamily: FF }}>System / Module Icons</div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {systemIcons.map(icon => (
              <div key={icon.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(18,23,33,0.7)', border: '1px solid #232A38', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  {icon.emoji}
                </div>
                <span style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{icon.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── 7. State Badges ───
function StateBadges() {
  const states = [
    { id: 'zen', label: 'Zen', emoji: '😌', color: '#66BB6A', glow: 'rgba(102,187,106,0.3)', desc: 'Готов к победам, фокус 100%' },
    { id: 'aggressive', label: 'Aggressive', emoji: '😤', color: '#EF5350', glow: 'rgba(239,83,80,0.3)', desc: 'Раздражен, риск токсичного поведения' },
    { id: 'tilted', label: 'Tilted', emoji: '😵', color: '#BA68C8', glow: 'rgba(186,104,200,0.3)', desc: 'Эмоциональное выгорание, апатия' },
  ];

  return (
    <Section title="State Badges & Indicators" subtitle="Zen / Aggressive / Tilted — везде в интерфейсе">
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {states.map(s => (
          <div
            key={s.id}
            style={{
              background: 'rgba(18,23,33,0.7)',
              border: `1px solid ${s.color}35`,
              borderRadius: 18,
              padding: '18px 22px',
              backdropFilter: 'blur(12px)',
              boxShadow: `0 4px 20px ${s.glow}`,
              minWidth: 200,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${s.color}15`, border: `2px solid ${s.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                {s.emoji}
              </div>
              <div>
                <div style={{ color: s.color, fontSize: 15, fontWeight: 700, fontFamily: FF }}>{s.label}</div>
                <div
                  style={{
                    display: 'inline-block',
                    marginTop: 3,
                    padding: '2px 8px',
                    borderRadius: 8,
                    background: `${s.color}18`,
                    color: s.color,
                    fontSize: 9,
                    fontWeight: 700,
                    fontFamily: FF,
                  }}
                >
                  ● {s.label.toUpperCase()}
                </div>
              </div>
            </div>
            <p style={{ color: '#A1A1A1', fontSize: 11, lineHeight: 1.5, fontFamily: FF }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── 8. Navigation Bar ───
function NavigationBar() {
  const [activeNav, setActiveNav] = useState<'dashboard' | 'academy' | 'community'>('dashboard');

  const items: Array<{ id: 'dashboard' | 'academy' | 'community'; label: string }> = [
    { id: 'dashboard', label: 'Anti-tilt' },
    { id: 'academy', label: 'Academy' },
    { id: 'community', label: 'Community' },
  ];

  function NavIcon({ id, active }: { id: string; active: boolean }) {
    const c = active ? 'url(#nb)' : '#A1A1A1';
    return (
      <>
        <defs>
          <linearGradient id="nb" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6C4AFF" />
            <stop offset="100%" stopColor="#21DFFF" />
          </linearGradient>
        </defs>
        {id === 'dashboard' && (
          <>
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.4 0 2.5-1.1 2.5-2.5 0-1.5-1.5-3-2.5-4-1 1-2.5 2.5-2.5 4z" stroke={c} />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10c0-1.3-.3-2.6-.8-3.8C19.7 10 17 11.3 15 11c-2.5-.4-4-3.5-3-6z" stroke={c} />
          </>
        )}
        {id === 'academy' && (
          <>
            <line x1="6" y1="12" x2="10" y2="12" stroke={c} />
            <line x1="8" y1="10" x2="8" y2="14" stroke={c} />
            <circle cx="15" cy="12" r="1" fill={active ? '#21DFFF' : '#A1A1A1'} />
            <circle cx="17" cy="10" r="1" fill={active ? '#6C4AFF' : '#A1A1A1'} />
            <rect x="2" y="8" width="20" height="8" rx="4" stroke={c} />
          </>
        )}
        {id === 'community' && (
          <>
            <circle cx="9" cy="7" r="3" stroke={c} />
            <path d="M3 20c0-4 2.7-6 6-6" stroke={c} />
            <circle cx="15" cy="7" r="3" stroke={c} />
            <path d="M15 14c3.3 0 6 2 6 6" stroke={c} />
            <path d="M9 14c1.8 0 3.3.6 4.5 1.5" stroke={c} />
          </>
        )}
      </>
    );
  }

  return (
    <Section title="Bottom Navigation Bar" subtitle="Anti-tilt / Academy / Community — 3 главных раздела">
      <div style={{ maxWidth: 375 }}>
        <div
          style={{
            background: 'rgba(8,12,20,0.95)',
            borderTop: '1px solid #232A38',
            backdropFilter: 'blur(12px)',
            borderRadius: '0 0 20px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: '12px 8px',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
          }}
        >
          {items.map(item => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 3,
                  padding: '6px 20px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  opacity: isActive ? 1 : 0.6,
                  transition: 'all 0.2s',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <NavIcon id={item.id} active={isActive} />
                </svg>
                <span style={{ fontSize: 10, color: isActive ? '#F1F1F1' : '#A1A1A1', fontFamily: FF }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
        <p style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF, marginTop: 10 }}>
          ↑ Кликни для переключения активной вкладки
        </p>
      </div>
    </Section>
  );
}

// ─── Main Page ───
export default function UIKitPage() {
  return (
    <div
      style={{
        minHeight: '100%',
        padding: '36px 40px 60px',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        fontFamily: FF,
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ width: 48, height: 48, background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M10.5 21a7.5 7.5 0 0 0 7.5-7.5V10.5a7.5 7.5 0 0 0-7.5 7.5V21Z" />
              <path d="M13.5 3a7.5 7.5 0 0 0-7.5 7.5v3a7.5 7.5 0 0 0 7.5-7.5V3Z" />
              <line x1="7" y1="17" x2="17" y2="7" />
            </svg>
          </div>
          <div>
            <h1 style={{ color: '#F1F1F1', fontSize: 28, fontWeight: 800, fontFamily: FF, letterSpacing: 0.5, lineHeight: 1.1 }}>
              TiltProof UI Kit
            </h1>
            <p style={{ color: '#A1A1A1', fontSize: 13, fontFamily: FF }}>
              Cyber-Wellness Design System v1.0 · Dark Mode Only
            </p>
          </div>
        </div>
        <p style={{ color: '#A1A1A1', fontSize: 14, lineHeight: 1.7, maxWidth: 700, fontFamily: FF }}>
          Полная дизайн-система для мобильного приложения TiltProof — платформы психической реабилитации для геймеров.
          Стиль: <span style={{ color: '#6C4AFF' }}>Cyber-Wellness</span> — футуристичная эстетика + успокаивающая психология.
        </p>

        {/* Quick tokens */}
        <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
          {[
            { label: 'Font', value: 'Inter Tight' },
            { label: 'Radius', value: '14–24px' },
            { label: 'Blur', value: 'Backdrop 12px' },
            { label: 'Mode', value: 'Dark only' },
          ].map(t => (
            <div
              key={t.label}
              style={{
                padding: '5px 12px',
                background: 'rgba(18,23,33,0.7)',
                border: '1px solid #232A38',
                borderRadius: 20,
                display: 'flex',
                gap: 6,
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#A1A1A1', fontSize: 10, fontFamily: FF }}>{t.label}:</span>
              <span style={{ color: '#F1F1F1', fontSize: 10, fontWeight: 600, fontFamily: FF }}>{t.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sections */}
      <ColorPalette />
      <Typography />
      <Buttons />
      <InputFields />
      <Cards />
      <Icons />
      <StateBadges />
      <NavigationBar />
    </div>
  );
}