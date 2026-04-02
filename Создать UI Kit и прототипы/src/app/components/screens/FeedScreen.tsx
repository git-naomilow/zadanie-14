import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { usePrototype } from '../prototype/PrototypeContext';
import BottomNav from '../prototype/BottomNav';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const FF = 'Inter Tight, sans-serif';

const TABS = [
  { id: 'support', label: 'Поддержка' },
  { id: 'psychology', label: 'Психология' },
  { id: 'motivation', label: 'Мотивация' },
  { id: 'relax', label: 'Релакс' },
];

function WaveformCard() {
  const bars = Array.from({ length: 32 }, (_, i) => {
    const heights = [20, 35, 28, 45, 60, 42, 38, 55, 70, 48, 32, 65, 50, 40, 72, 58, 44, 62, 36, 52, 68, 45, 30, 56, 48, 38, 64, 42, 55, 30, 48, 35];
    return heights[i % heights.length];
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      style={{
        background: 'rgba(18,23,33,0.7)',
        border: '1px solid #232A38',
        borderRadius: 16,
        padding: '14px 16px',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="flex items-center gap-3">
        <button
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </button>

        <div className="flex-1">
          <div className="flex items-end gap-0.5" style={{ height: 36 }}>
            {bars.map((h, i) => (
              <div
                key={i}
                style={{
                  width: 3,
                  height: `${h}%`,
                  background: i < 12
                    ? 'linear-gradient(to top, #6C4AFF, #21DFFF)'
                    : 'rgba(161,161,161,0.3)',
                  borderRadius: 2,
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>

        <span style={{ color: '#A1A1A1', fontSize: 11, flexShrink: 0 }}>0:42</span>
      </div>
      <p style={{ color: '#A1A1A1', fontSize: 12, marginTop: 10, lineHeight: 1.4 }}>
        🎧 Нажмите для расшифровки — дыхательная практика 4-7-8
      </p>
    </motion.div>
  );
}

const feedContent: Record<string, Array<{
  id: number;
  thumbnail: string;
  title: string;
  creator: string;
  duration: string;
  tag: string;
  tagColor: string;
}>> = {
  support: [
    {
      id: 1,
      thumbnail: 'https://images.unsplash.com/photo-1577344718665-3e7c0c1ecf6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'посмотри это если ты в тильте',
      creator: 'Simon Kim',
      duration: '3:14',
      tag: 'Support',
      tagColor: '#66BB6A',
    },
    {
      id: 2,
      thumbnail: 'https://images.unsplash.com/photo-1758274526584-7f42956db4b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'дыхательная практика 4-7-8 для снятия стресса',
      creator: 'WellnessHub',
      duration: '5:22',
      tag: 'Relax',
      tagColor: '#21DFFF',
    },
  ],
  psychology: [
    {
      id: 3,
      thumbnail: 'https://images.unsplash.com/photo-1767475190533-19cd3908c07f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Как работает дофамин в играх и почему ты тильтуешь',
      creator: 'Dr. MindGames',
      duration: '7:48',
      tag: 'Psychology',
      tagColor: '#BA68C8',
    },
    {
      id: 4,
      thumbnail: 'https://images.unsplash.com/photo-1577344718665-3e7c0c1ecf6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Техники контроля гнева за 3 минуты',
      creator: 'MentalReset',
      duration: '3:05',
      tag: 'Psychology',
      tagColor: '#BA68C8',
    },
  ],
  motivation: [
    {
      id: 5,
      thumbnail: 'https://images.unsplash.com/photo-1757031299772-e5efc55ae5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Never gonna give you up — классика мотивации',
      creator: 'Rick Astley',
      duration: '3:32',
      tag: 'Motivation',
      tagColor: '#EF5350',
    },
    {
      id: 6,
      thumbnail: 'https://images.unsplash.com/photo-1761956424993-ec18823d462a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Путь S1mple — от тильта к легенде',
      creator: 'ESL Clips',
      duration: '10:15',
      tag: 'Motivation',
      tagColor: '#EF5350',
    },
  ],
  relax: [
    {
      id: 7,
      thumbnail: 'https://images.unsplash.com/photo-1758274526584-7f42956db4b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Lo-Fi beats — Chill & Focus session',
      creator: 'ChillHop Radio',
      duration: 'Live',
      tag: 'Relax',
      tagColor: '#21DFFF',
    },
    {
      id: 8,
      thumbnail: 'https://images.unsplash.com/photo-1577344718665-3e7c0c1ecf6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      title: 'Медитация для геймеров — 5 минут покоя',
      creator: 'ZenGamer',
      duration: '5:00',
      tag: 'Relax',
      tagColor: '#21DFFF',
    },
  ],
};

function VideoCard({ item, delay }: { item: typeof feedContent.support[0]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        background: 'rgba(18,23,33,0.7)',
        border: '1px solid #232A38',
        borderRadius: 16,
        overflow: 'hidden',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', height: 140 }}>
        <ImageWithFallback
          src={item.thumbnail}
          alt={item.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 50%, rgba(8,12,20,0.8) 100%)',
          }}
        />
        {/* Play button */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </div>
        </div>
        {/* Duration badge */}
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            padding: '2px 7px',
            borderRadius: 6,
            background: 'rgba(0,0,0,0.7)',
            color: '#F1F1F1',
            fontSize: 10,
            fontFamily: FF,
            fontWeight: 600,
          }}
        >
          {item.duration}
        </div>
        {/* Tag badge */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            padding: '2px 8px',
            borderRadius: 6,
            background: `${item.tagColor}20`,
            border: `1px solid ${item.tagColor}50`,
            color: item.tagColor,
            fontSize: 10,
            fontFamily: FF,
            fontWeight: 600,
          }}
        >
          {item.tag}
        </div>
      </div>
      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <p style={{ color: '#F1F1F1', fontSize: 13, fontWeight: 600, lineHeight: 1.3, marginBottom: 6, fontFamily: FF }}>
          {item.title}
        </p>
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 8,
              color: 'white',
              fontWeight: 700,
            }}
          >
            {item.creator[0]}
          </div>
          <span style={{ color: '#A1A1A1', fontSize: 11, fontFamily: FF }}>{item.creator}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedScreen() {
  const { feedTab, setFeedTab } = usePrototype();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [feedTab]);

  const currentContent = feedContent[feedTab] || feedContent.support;

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#080C14', fontFamily: FF }}
    >
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(33,223,255,0.07) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-10 pb-2 z-10">
        <div className="flex items-center gap-2">
          <div style={{ width: 26, height: 26, background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M10.5 21a7.5 7.5 0 0 0 7.5-7.5V10.5a7.5 7.5 0 0 0-7.5 7.5V21Z" />
              <path d="M13.5 3a7.5 7.5 0 0 0-7.5 7.5v3a7.5 7.5 0 0 0 7.5-7.5V3Z" />
              <line x1="7" y1="17" x2="17" y2="7" />
            </svg>
          </div>
          <span style={{ color: '#F1F1F1', fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>Anti-Tilt Feed</span>
        </div>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #6C4AFF, #21DFFF)', border: '2px solid #EF5350', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>
          ex
        </div>
      </div>

      {/* Tabs */}
      <div className="flex z-10 px-3 py-2" style={{ borderBottom: '1px solid #232A38' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setFeedTab(tab.id)}
            style={{
              flex: 1,
              padding: '7px 4px',
              background: 'none',
              border: 'none',
              borderBottom: feedTab === tab.id ? '2px solid transparent' : '2px solid transparent',
              fontSize: 11,
              fontWeight: feedTab === tab.id ? 700 : 500,
              color: feedTab === tab.id ? '#F1F1F1' : '#A1A1A1',
              fontFamily: FF,
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
            {feedTab === tab.id && (
              <motion.div
                layoutId="feedTabIndicator"
                style={{
                  position: 'absolute',
                  bottom: -2,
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

      {/* Content */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 z-10 flex flex-col gap-4">
        <WaveformCard />
        {currentContent.map((item, i) => (
          <VideoCard key={item.id} item={item} delay={0.1 + i * 0.1} />
        ))}
        <div style={{ height: 8 }} />
      </div>

      <BottomNav />
    </div>
  );
}
