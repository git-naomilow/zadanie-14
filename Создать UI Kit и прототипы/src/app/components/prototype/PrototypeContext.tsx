import { createContext, useContext, useState, ReactNode } from 'react';

export type Emotion = 'zen' | 'aggressive' | 'tilted' | null;
export type Screen =
  | 'checkin'
  | 'dashboard'
  | 'analytics'
  | 'feed'
  | 'academy'
  | 'community';

export type TransitionDir = 'left' | 'right' | 'up' | 'down' | 'fade';

interface PrototypeContextType {
  currentScreen: Screen;
  prevScreen: Screen | null;
  transitionDir: TransitionDir;
  selectedEmotion: Emotion;
  selectedGame: string | null;
  communityTab: string;
  feedTab: string;
  navigate: (screen: Screen, dir?: TransitionDir) => void;
  setEmotion: (e: Emotion) => void;
  openGame: (game: string) => void;
  closeGame: () => void;
  setCommunityTab: (t: string) => void;
  setFeedTab: (t: string) => void;
  chatMessages: ChatMessage[];
  sendMessage: (text: string) => void;
}

export interface ChatMessage {
  id: number;
  user: string;
  text: string;
  emotion: 'zen' | 'aggressive' | 'tilted' | 'system';
  isMine?: boolean;
}

const PrototypeContext = createContext<PrototypeContextType | null>(null);

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('checkin');
  const [prevScreen, setPrevScreen] = useState<Screen | null>(null);
  const [transitionDir, setTransitionDir] = useState<TransitionDir>('left');
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion>(null);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [communityTab, setCommunityTab] = useState('ventroom');
  const [feedTab, setFeedTab] = useState('support');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 1, user: 'zxcursedmaks', text: 'кто в доту ??????', emotion: 'aggressive' },
    { id: 2, user: 'Syntari', text: 'ребят, займитесь собой, сходите в зал, учитесь, хватит играть игры', emotion: 'tilted' },
    { id: 3, user: 'exteption', text: 'Тиммейт в CS2 просто #@#!. Руинит каждую катку.', emotion: 'aggressive', isMine: true },
    { id: 4, user: 'WPS Office', text: 'Сообщения в Vent Room удаляются через 24 часа. Будь вежлив.', emotion: 'system' },
  ]);

  const navigate = (screen: Screen, dir: TransitionDir = 'left') => {
    setPrevScreen(currentScreen);
    setTransitionDir(dir);
    setCurrentScreen(screen);
  };

  const setEmotion = (e: Emotion) => setSelectedEmotion(e);

  const openGame = (game: string) => setSelectedGame(game);
  const closeGame = () => setSelectedGame(null);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setChatMessages(prev => [
      ...prev,
      { id: Date.now(), user: 'exteption', text, emotion: 'aggressive', isMine: true },
    ]);
  };

  return (
    <PrototypeContext.Provider
      value={{
        currentScreen,
        prevScreen,
        transitionDir,
        selectedEmotion,
        selectedGame,
        communityTab,
        feedTab,
        navigate,
        setEmotion,
        openGame,
        closeGame,
        setCommunityTab,
        setFeedTab,
        chatMessages,
        sendMessage,
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext);
  if (!ctx) throw new Error('usePrototype must be used inside PrototypeProvider');
  return ctx;
}
