import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrototype, ChatMessage } from '../prototype/PrototypeContext';
import BottomNav from '../prototype/BottomNav';

const FF = 'Inter Tight, sans-serif';

const TABS = [
  { id: 'ventroom', label: 'Vent Room' },
  { id: 'lfm', label: 'LFM' },
  { id: 'gamechat', label: 'Игровой чат' },
];

const emotionColors: Record<string, string> = {
  zen: '#66BB6A',
  aggressive: '#EF5350',
  tilted: '#BA68C8',
  system: '#6C4AFF',
};

const emotionLabels: Record<string, string> = {
  zen: 'Zen',
  aggressive: 'Aggressive',
  tilted: 'Tilted',
  system: 'System',
};

function EmotionDot({ emotion }: { emotion: ChatMessage['emotion'] }) {
  return (
    <div
      style={{
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: emotionColors[emotion],
        flexShrink: 0,
      }}
    />
  );
}

function Avatar({ user, emotion }: { user: string; emotion: ChatMessage['emotion'] }) {
  const initials = user === 'WPS Office' ? 'W' : user.slice(0, 2);
  const bg =
    emotion === 'system'
      ? 'linear-gradient(135deg, #6C4AFF, #21DFFF)'
      : emotion === 'zen'
      ? 'rgba(102,187,106,0.2)'
      : emotion === 'aggressive'
      ? 'rgba(239,83,80,0.2)'
      : 'rgba(186,104,200,0.2)';

  return (
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        background: bg,
        border: `1.5px solid ${emotionColors[emotion]}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: emotion === 'system' ? '#fff' : emotionColors[emotion],
        fontSize: 10,
        fontWeight: 700,
        flexShrink: 0,
        fontFamily: FF,
      }}
    >
      {initials}
    </div>
  );
}

function MessageBubble({ msg, isNew }: { msg: ChatMessage; isNew?: boolean }) {
  const isSystem = msg.emotion === 'system';

  if (isSystem) {
    return (
      <motion.div
        initial={isNew ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'rgba(108,74,255,0.08)',
          border: '1px solid rgba(108,74,255,0.25)',
          borderRadius: 12,
          padding: '8px 12px',
          marginBottom: 8,
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <Avatar user={msg.user} emotion={msg.emotion} />
          <span style={{ color: '#6C4AFF', fontSize: 11, fontWeight: 700, fontFamily: FF }}>{msg.user}</span>
          <span style={{ color: '#6C4AFF', fontSize: 9, fontFamily: FF, opacity: 0.7 }}>· System</span>
        </div>
        <p style={{ color: '#A1A1A1', fontSize: 11.5, lineHeight: 1.5, fontFamily: FF }}>
          {msg.text}
        </p>
      </motion.div>
    );
  }

  if (msg.isMine) {
    return (
      <motion.div
        initial={isNew ? { opacity: 0, y: 10, scale: 0.95 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}
      >
        <div style={{ maxWidth: '80%' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(108,74,255,0.25), rgba(33,223,255,0.15))',
              border: '1px solid rgba(108,74,255,0.35)',
              borderRadius: '14px 14px 4px 14px',
              padding: '8px 12px',
            }}
          >
            <div className="flex items-center gap-1.5 mb-1 justify-end">
              <EmotionDot emotion={msg.emotion} />
              <span style={{ color: '#F1F1F1', fontSize: 11, fontWeight: 700, fontFamily: FF }}>{msg.user}</span>
            </div>
            <p style={{ color: '#F1F1F1', fontSize: 12.5, lineHeight: 1.5, fontFamily: FF }}>
              {msg.text}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 10, scale: 0.95 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}
    >
      <Avatar user={msg.user} emotion={msg.emotion} />
      <div style={{ flex: 1 }}>
        <div
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: `1px solid ${emotionColors[msg.emotion]}30`,
            borderRadius: '4px 14px 14px 14px',
            padding: '8px 12px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span style={{ color: emotionColors[msg.emotion], fontSize: 11, fontWeight: 700, fontFamily: FF }}>
              {msg.user}
            </span>
            <div
              style={{
                padding: '1px 6px',
                borderRadius: 6,
                background: `${emotionColors[msg.emotion]}18`,
                color: emotionColors[msg.emotion],
                fontSize: 9,
                fontWeight: 600,
                fontFamily: FF,
              }}
            >
              {emotionLabels[msg.emotion]}
            </div>
          </div>
          <p style={{ color: '#F1F1F1', fontSize: 12.5, lineHeight: 1.5, fontFamily: FF }}>
            {msg.text}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

const LFM_PLAYERS = [
  { id: 1, user: 'Syntari', emotion: 'zen' as const, game: 'Dota 2', rank: 'Legend', note: 'Ищу поддержку, тильт не берём' },
  { id: 2, user: 'ghostq', emotion: 'zen' as const, game: 'CS2', rank: 'Supreme', note: 'Full party MM, спокойная атмосфера' },
  { id: 3, user: 'KiraBloom', emotion: 'zen' as const, game: 'Valorant', rank: 'Platinum', note: 'Casual ranked, no flame' },
];

function LFMTab() {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
      <div style={{ color: '#A1A1A1', fontSize: 11, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', fontFamily: FF, marginBottom: 4 }}>
        🟢 Zen-only игроки
      </div>
      {LFM_PLAYERS.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          style={{
            background: 'rgba(18,23,33,0.7)',
            border: '1px solid rgba(102,187,106,0.25)',
            borderRadius: 14,
            padding: '12px 14px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3">
            <Avatar user={p.user} emotion={p.emotion} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 700, fontFamily: FF }}>{p.user}</span>
                <div style={{ padding: '1px 6px', borderRadius: 6, background: 'rgba(102,187,106,0.15)', color: '#66BB6A', fontSize: 9, fontWeight: 600, fontFamily: FF }}>
                  Zen
                </div>
              </div>
              <div style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF }}>{p.game} · {p.rank}</div>
              <div style={{ color: '#A1A1A1', fontSize: 11, marginTop: 4, fontFamily: FF }}>{p.note}</div>
            </div>
            <button
              style={{
                padding: '6px 12px',
                borderRadius: 10,
                background: 'linear-gradient(90deg, #6C4AFF, #21DFFF)',
                border: 'none',
                color: '#fff',
                fontSize: 11,
                fontWeight: 700,
                fontFamily: FF,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              Invite
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function GameChatTab() {
  const gameChatMessages = [
    { id: 1, user: 'xX_ProPlayer', text: 'Кто в Дота 2? — Патч норм', emotion: 'zen' as const },
    { id: 2, user: 'Noname99', text: 'Вало ранкед, нужен 5-й, мид минимум', emotion: 'zen' as const },
    { id: 3, user: 'WPS Office', text: 'Правило чата: без токсика, иначе бан.', emotion: 'system' as const },
  ];
  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-2">
      {gameChatMessages.map((msg) => (
        <MessageBubble key={msg.id} msg={{ ...msg, isMine: false }} />
      ))}
    </div>
  );
}

export default function CommunityScreen() {
  const { communityTab, setCommunityTab, chatMessages, sendMessage } = usePrototype();
  const [inputText, setInputText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText('');
  };

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#080C14', fontFamily: FF }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-10 pb-3 z-10">
        <span style={{ color: '#F1F1F1', fontSize: 20, fontWeight: 700 }}>Community</span>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', border: '2px solid #EF5350', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>
          ex
        </div>
      </div>

      {/* Tabs */}
      <div className="flex z-10 px-3" style={{ borderBottom: '1px solid #232A38' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setCommunityTab(tab.id)}
            style={{
              flex: 1,
              padding: '8px 4px',
              background: 'none',
              border: 'none',
              fontSize: 11.5,
              fontWeight: communityTab === tab.id ? 700 : 500,
              color: communityTab === tab.id ? '#F1F1F1' : '#A1A1A1',
              fontFamily: FF,
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
            {communityTab === tab.id && (
              <motion.div
                layoutId="commTabIndicator"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: 'linear-gradient(90deg, #6C4AFF, #21DFFF)',
                  borderRadius: 2,
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {communityTab === 'ventroom' && (
          <motion.div
            key="ventroom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-1 overflow-hidden"
          >
            {/* Chat area */}
            <div ref={messagesRef} className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
              {/* 24h notice */}
              <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: 20,
                    background: 'rgba(108,74,255,0.1)',
                    color: '#A1A1A1',
                    fontSize: 10,
                    fontFamily: FF,
                  }}
                >
                  🔒 Vent Room — сообщения исчезают через 24ч
                </span>
              </div>
              {chatMessages.map((msg, i) => (
                <MessageBubble
                  key={msg.id}
                  msg={msg}
                  isNew={i === chatMessages.length - 1 && chatMessages.length > 4}
                />
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input bar */}
            <div
              style={{
                padding: isFocused ? '8px 12px 12px' : '8px 12px 0',
                borderTop: '1px solid #232A38',
                background: 'rgba(8,12,20,0.95)',
                backdropFilter: 'blur(12px)',
                transition: 'padding 0.2s',
              }}
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Сообщение..."
                  style={{
                    flex: 1,
                    background: 'rgba(18,23,33,0.8)',
                    border: isFocused ? '1px solid rgba(108,74,255,0.5)' : '1px solid #232A38',
                    borderRadius: 22,
                    padding: '9px 16px',
                    color: '#F1F1F1',
                    fontSize: 13,
                    fontFamily: FF,
                    outline: 'none',
                    boxShadow: isFocused ? '0 0 0 2px rgba(108,74,255,0.15)' : 'none',
                    transition: 'all 0.2s',
                  }}
                />
                <button
                  onClick={handleSend}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: inputText.trim()
                      ? 'linear-gradient(135deg, #6C4AFF, #21DFFF)'
                      : 'rgba(255,255,255,0.05)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: inputText.trim() ? 'pointer' : 'not-allowed',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {communityTab === 'lfm' && (
          <motion.div
            key="lfm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-1 overflow-hidden"
          >
            <LFMTab />
          </motion.div>
        )}

        {communityTab === 'gamechat' && (
          <motion.div
            key="gamechat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col flex-1 overflow-hidden"
          >
            <GameChatTab />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Only show BottomNav when keyboard is not focused */}
      {!isFocused && <BottomNav />}
    </div>
  );
}
