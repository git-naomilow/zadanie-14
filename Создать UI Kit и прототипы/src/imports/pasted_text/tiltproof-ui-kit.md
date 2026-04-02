Generate a comprehensive, professional, and visually stunning UI Kit and all 6 screens for a gaming mental health mobile app called "TiltProof" (Dark Mode only), based on the user flow in image_8.png. The style must be high-end "Cyber-Wellness" (blending futuristic tech aesthetic with calming psychology), minimalist, immersive, and incredibly sleek.

I. DESIGN TOKENS (STYLES)

1. COLOR PALETTE (Strict Dark Mode):
   - Background: `Midnight Navy` (#080C14). Deep, dark, slightly blue-shifted black.
   - Elements (Cards): `Obsidian Glass` (#121721 with 70% opacity & backdrop blur), with a 1px border (#232A38).
   - Primary Accent: Future-gradient: `Electric Indigo` (#6C4AFF) -> `Cyber Cyan` (#21DFFF).
   - State Colors:
     - Zen (Calm): `Pastel Emerald` (#66BB6A).
     - Aggressive (Angry): `Muted Crimson` (#EF5350).
     - Tilted (Burnt out): `Neutral Lavender` (#BA68C8).
   - Text (Primary): `Ghost White` (#F1F1F1).
   - Text (Secondary/Labels): `Steel Grey` (#A1A1A1).
   - SOS Button: Pulsating glow `#FF1744`.

2. TYPOGRAPHY (Inter Tight font family):
   - H1 (Welcome Title): 28pt Bold, `Ghost White`. (Example: "Привет, exteption!")
   - H2 (Screen/Section Titles): 20pt Bold, `Ghost White`.
   - H3 (Subsection/Card Titles): 16pt Medium, `Ghost White`.
   - Body Text: 14pt Regular, `Steel Grey`. (Used for chat logs, advice text, video descriptions).
   - UI Labels/Stats: 12pt Regular, `Steel Grey`. (Navigation, statuses, dates).

II. UI KIT COMPONENTS

1. BUTTONS:
   - Primary: Large, rounded (24px radius), using Future-gradient. Whitespace around text. states: Default, Hover (subtle brightness bump), Tap.
   - Emotion Buttons (Massive): Recreate the circular Zen, Aggressive, Tilted buttons from image_8.png, but improve them: Larger icon, better icon rendering, and a soft outer glow corresponding to their state color (Zen=Green, etc.). Add a Neomorphic depth effect. Large text labels below.
   - SOS Button: A large circular button on PC overlay simulation (but show it here in the kit). It must have a pulsating, semi-transparent red glow, a simple SOS text, and a heart-rate line icon.

2. INPUT FIELDS:
   - Modern, sleek input fields with light border and soft placeholder text ("Сообщение..."). States: Default, Focus (border changes to Future-gradient), Error. Include a search bar component with a clean icon.

3. CARDS (Glassmorphism):
   - Academy Card: Glassmorphism effect, subtle image thumbnail (e.g., stylized Dota 2 map with anti-tilt markers), clean title, short description, and a 'Read' button.
   - Player Card: Used in chat. Includes a circular avatar with a color border (Zen/Tilted), username, a brief message, and a status badge (Zen/Tilted).
   - Analytical Widget: Card with simple, elegant data visualizations (e.g., a mini bar chart of tilt instances by game).

4. ICONOGRAPHY:
   - Create a set of custom, sleek line icons for: Bottom Nav (Anti-tilt [fire], Academy [gamepad], Community [group]), System (Support, Motivation, Psychology, Relax, Meditation, Focus Mode). Games (Valorant, CS2, Dota 2, Apex Legends).

III. SCREEN SPECIFICATIONS (Improved from image_8.png)

Render all 6 screens as defined below, with correct Russian text. Each screen must have the specific RGB edge glow (Red/Green) seen in image_8.png.

1. SCREEN 1: CHECK-IN (Как ты себя чувствуешь?)
   - Keep layout but improve components. Dark background, large H1 title "Как ты себя чувствуешь?". The three massive, glowing, improved Emotion Buttons centered vertically (Zen, Aggressive, Tilted). Large Russian text labels. Below, a sleek, gradient primary button: "Продолжить". Sub subtly smoke animation in background.

2. SCREEN 2: DASHBOARD (Привет, exteption!)
   - Top panel: TiltProof logo, notification icon, avatar with glowing Red Aggressive border. Title H1: "Привет, exteption!". Status Card below: Shows Current Condition (Red Aggressive icon with label "Раздражен, есть риск тильта"). Simple summary widget: "Прогресс сегодня: Игры: 3 | Тильт: 1". Outlined calendar shortcut card "Календарь эмоций >". At the bottom, a stylish Advice Card with glowing Support icon and text: "Ты часто тильтуешь после 3-й катки — сделай перерыв!". Navigation (Anti-tilt active).

3. SCREEN 3: ANALYTICS (Календарь эмоций)
   - Layout: Keep the color dot grid (Green=Zen, Red=Aggressive, Purple=Tilted). Clean up spacing. Underneath, instead of list items, create 3 detailed Data Widgets: 1. "Самый Тильтовый Момент: [Game Title] (after match 3)", 2. "Топ Тиммейтов: [Username] (Zen)", 3. "Твой доминирующий статус: Zen (75% of time)". Academy Content preview cards at the bottom. Navigation (Anti-tilt active).

4. SCREEN 4: FEED (Anti-Tilt Feed)
   - Title: "Anti-Tilt Feed". Clean tab bar at the top with glowing indicators: "Поддержка" (Selected, Blue), "Психология", "Мотивация", "Релакс". Content area below. Replace joke content. Create realistic Support video cards: Simon Kim (better thumbnail), Rick Astley Motivation (cleaner, not placeholder text), Meditative Breathing animation. Keep the refined audio waveform. Navigation (Anti-tilt active).

5. SCREEN 5: ACADEMY (Academy)
   - Title: "Academy". Immersive grid of 4 game cards: Valorant, CS2, Dota 2, Apex Legends. Each card is Glassmorphic with subtle, high-quality game art, clean title, and a 'View Courses' link. Add a subtle hover state to cards. Bottom link "*еще игры*". Navigation (Academy active).

6. SCREEN 6: COMMUNITY (Vent Room)
   - Title: "Community". Refined tab bar: "Vent Room" (Selected, Blue), "LFM", "Игровой чат". Chat area below (Vent Room). Crucially, replace joke text with realistic venting:
     - Avatar 1 (Red border) zxcursedmaks: "кто в доту ??????" (Tilted status)
     - Avatar 2 (Purple border) Syntari: "ребят, займитесь собой, сходите в зал, учитесь, хватит играть игры" (Tilted status)
     - Avatar 3 (Red border) exteption: "Тиммейт в CS2 просто #@#!. Руинит каждую катку." (Aggressive status, note the censorship).
     - Bot message WPS Office: "Сообщения в Vent Room удаляются через 24 часа. Будь вежлив." (System message).
   - Bottom input bar: Sleek text input field "Сообщение..." and a gradient send button. Navigation (Community active).

IV. INTERACTIVE PROTOTYPE & ANIMATIONS

Construct an interactive prototype linking the screens together, demonstrating a logical user flow and using advanced transitions for immersion.

1. USER FLOW ACTIONS:
   - Check-in: Tap 'Zen' emotion -> Navigate to Dashboard (Slide left, or zoom-in effect).
   - Dashboard: Tap 'Календарь эмоций >' -> Navigate to Analytics (Slide up).
   - Academy: Tap a game card -> Simulate course list overlay.
   - Community: Bottom input focused -> Simulate keyboard push-up. Tap send -> Message appears with typing animation.

2. ANIMATIONS:
   - Transitions: Screens must not "snap". Use "Slide-up" (e.g., Dash to Analytics), "Slide-left" (Nav taps), and "Fade" transitions where appropriate. All animations should be ease-in-out.
   - Components: Emotion Buttons should have a soft, pulsing outer glow when in focus or active. SOS button on overlay (simulate) should pulse red. Data widgets in Analytics should animate-in from the bottom.
   - Edge RGB Glow: The edge glow from image_8.png must be present and subtly pulse to match the active state (Green for Zen screens, Red for Aggressive screens).