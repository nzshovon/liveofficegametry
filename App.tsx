import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameSettings, Item, Destination, LeaderboardEntry } from './types';
import { ALL_ITEMS, DESTINATIONS, Scenes, Icons } from './constants';
import { audio } from './services/audioService';
import { LeaderboardService } from './services/leaderboardService';
import { RefreshCcw, Award, Home, Play, Settings, Maximize, Download, Trash2 } from 'lucide-react';

// --- COMPONENTS ---

// 1. LANDING VIEW
const LandingView = ({ 
  onPlay, 
  leaderboardVisible, 
  leaderboardData 
}: { 
  onPlay: () => void, 
  leaderboardVisible: boolean, 
  leaderboardData: LeaderboardEntry[] 
}) => {
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => console.log(e));
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('./assets/background.png')", backgroundColor: '#FFD400' }} 
      />
      <div className="absolute inset-0 z-0 bg-black/10" />

      {/* Fullscreen Toggle - Positioned at Screen Corner */}
      <button 
          onClick={toggleFullScreen}
          className="absolute top-4 right-4 p-2.5 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors z-50 backdrop-blur-sm"
          title="Toggle Fullscreen"
      >
          <Maximize size={24} />
      </button>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md p-4 pb-16 flex flex-col items-center">
        
        <div className="flex-1 flex items-center justify-center w-full mb-8">
            {/* Logo area placeholder */}
        </div>

        <button 
          onClick={onPlay}
          className="mb-6 px-16 py-6 bg-[#FFD400] text-black border-[5px] border-black rounded-lg shadow-[0_6px_0_#9A7A00] hover:translate-y-[-2px] active:translate-y-[2px] active:shadow-[0_2px_0_#9A7A00] transition-all font-retro text-2xl uppercase tracking-wider w-full max-w-xs"
        >
          Play
        </button>

        {leaderboardVisible && (
          <div className="w-full max-w-sm bg-white/95 rounded-xl shadow-xl overflow-hidden animate-pulse-custom">
            <h4 className="text-center font-bold text-[#B60F58] bg-[#ffe4f2] py-2 text-sm uppercase tracking-wider">🏆 Global Leaderboard</h4>
            <div className="overflow-y-auto max-h-48 text-sm p-3">
              {leaderboardData.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No winners yet. Be the first!</p>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-gray-500 text-[10px] uppercase border-b border-gray-100">
                      <th className="pb-1 pl-1">Rank</th>
                      <th className="pb-1">Name</th>
                      <th className="pb-1">Date</th>
                      <th className="pb-1 text-right pr-1">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardData.slice(0, 10).map((e, i) => (
                      <tr key={i} className="border-b border-gray-50 last:border-0 text-xs">
                        <td className="py-2 pl-1 font-bold text-gray-700">
                          {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                        </td>
                        <td className="py-2 text-gray-900 font-bold truncate max-w-[80px]">{e.name}</td>
                        <td className="py-2 text-gray-500 text-[10px]">
                           {e.timestamp ? new Date(e.timestamp).toLocaleString(undefined, {month:'short', day:'numeric', hour: '2-digit', minute:'2-digit'}) : '-'}
                        </td>
                        <td className="py-2 pr-1 text-right font-mono text-gray-600">
                          {(e.timeMs / 1000).toFixed(2)}s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. INTRO / DESTINATION SELECT VIEW
const IntroView = ({ 
  playerName, 
  onSelect, 
  onBack 
}: { 
  playerName: string, 
  onSelect: (id: string) => void, 
  onBack: () => void 
}) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="p-4 pt-8 pb-2 shrink-0">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-900 flex items-center gap-1 mb-4 font-bold text-sm">
          <Home size={16} /> Back
        </button>
        <h2 className="text-3xl font-black text-[#12131A] mb-1">Hi, {playerName}! <span className="text-2xl">👋</span></h2>
        <p className="text-gray-500 text-sm font-medium">Where are we packing for today?</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pt-0 space-y-4 pb-8 no-scrollbar">
        {DESTINATIONS.map(dest => (
          <button 
            key={dest.id}
            onClick={() => onSelect(dest.id)}
            className="w-full bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group text-left border border-gray-100 relative"
          >
            <div className="h-28 w-full bg-gray-100 relative overflow-hidden">
               {/* Scene Component */}
               <div className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700">
                  {Scenes[dest.id as keyof typeof Scenes]}
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
               <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-white font-black text-xl tracking-tight leading-none mb-0.5 shadow-black drop-shadow-lg">{dest.name}</h3>
               </div>
            </div>
            <div className="p-4 bg-white relative z-10">
               <p className="text-gray-600 text-xs font-bold leading-relaxed">{dest.blurb}</p>
               <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-[#E2136E] uppercase tracking-wider">
                  <span>Start Packing</span>
                  <div className="w-4 h-0.5 bg-[#E2136E] group-hover:w-8 transition-all" />
               </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// 2. MAIN APP CONTAINER
export default function App() {
  const [view, setView] = useState<'landing' | 'intro' | 'game'>('landing');
  const [settings, setSettings] = useState<GameSettings>({
    secretCode: 'admin',
    maxWrongPicks: 4,
    itemsToPack: 5,
    isLbVisible: true,
    idleTimeoutEnabled: true,
    gameDuration: 20
  });
  
  // Game State
  const [playerName, setPlayerName] = useState('');
  const [destination, setDestination] = useState<Destination | null>(null);
  
  // Modals
  const [showNameModal, setShowNameModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);

  // Stats for settings
  const [stats, setStats] = useState({ lifetimeWins: 0, totalGamesPlayed: 0 });

  // Load initial data
  useEffect(() => {
    // Load local settings if any
    const savedCode = localStorage.getItem('packngo_secret');
    if (savedCode) setSettings(s => ({...s, secretCode: savedCode}));

    const fetchLB = async () => {
      const data = await LeaderboardService.getLeaderboard();
      setLeaderboardData(data);
      setStats(LeaderboardService.getStats());
    };
    fetchLB();
  }, [view]);

  // Navigation handlers
  const goHome = () => setView('landing');
  
  const handlePlayClick = () => {
    audio.unlock();
    setShowNameModal(true);
  };

  const handleNameSubmit = (name: string) => {
    if (!name.trim()) return;
    
    // SECRET CODE LOGIC RESTORED: Check name against secret code
    if (name.toLowerCase() === settings.secretCode.toLowerCase()) {
      setShowNameModal(false);
      setShowSettingsModal(true);
    } else {
      setPlayerName(name);
      setShowNameModal(false);
      setView('intro');
    }
  };

  const handleDestSelect = (destId: string) => {
    const dest = DESTINATIONS.find(d => d.id === destId);
    if (dest) {
      setDestination(dest);
      setView('game');
    }
  };

  const downloadExcel = () => {
    if (!leaderboardData.length) {
        alert("No data to download.");
        return;
    }
    const headers = ['ID,Name,Destination,Time(ms),Date'];
    const rows = leaderboardData.map(e => `${e.id},"${e.name}",${e.destId},${e.timeMs},"${e.timestamp}"`);
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "packngo_leaderboard_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full h-screen bg-[#fff8fb] text-[#12131A] overflow-hidden flex justify-center">
      {/* Mobile container - Max width enforced for desktop to simulate vertical screen */}
      <div className="w-full max-w-[480px] h-full shadow-2xl bg-white relative flex flex-col">
        
        {view === 'landing' && (
          <LandingView 
            onPlay={handlePlayClick} 
            leaderboardVisible={settings.isLbVisible}
            leaderboardData={leaderboardData}
          />
        )}

        {view === 'intro' && (
          <IntroView 
            playerName={playerName} 
            onSelect={handleDestSelect} 
            onBack={goHome}
          />
        )}

        {view === 'game' && destination && (
          <GameView 
            playerName={playerName}
            destination={destination}
            settings={settings}
            onExit={goHome}
            onFinish={() => {
              LeaderboardService.getLeaderboard().then(setLeaderboardData);
            }}
          />
        )}

        {/* --- MODALS --- */}

        {/* Name Input Modal */}
        {showNameModal && (
          <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl animate-pulse-custom">
              <h3 className="text-xl font-black mb-4">Ready to Pack?</h3>
              <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
              <input 
                autoFocus
                type="text" 
                maxLength={24}
                className="w-full p-4 text-lg border-2 border-gray-200 rounded-xl font-bold focus:border-[#E2136E] focus:outline-none mb-6"
                placeholder="Enter your name"
                id="nameInput"
                onKeyDown={(e) => {
                   if(e.key === 'Enter') {
                     handleNameSubmit((e.target as HTMLInputElement).value);
                   }
                }}
              />
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setShowNameModal(false)}
                  className="px-4 py-2 rounded-xl text-[#E2136E] font-bold border-2 border-[#E2136E] hover:bg-pink-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    const val = (document.getElementById('nameInput') as HTMLInputElement).value;
                    handleNameSubmit(val);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#E2136E] text-white font-bold shadow-[0_4px_0_#B60F58] active:translate-y-[1px] active:shadow-[0_2px_0_#B60F58]"
                >
                  Start Packing
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Settings Modal */}
        {showSettingsModal && (
          <div className="absolute inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-black mb-1">⚙️ Secret Settings</h3>
              <p className="text-xs text-gray-500 mb-4">Game Configuration</p>
              
              <div className="space-y-4 text-sm font-bold text-gray-800">
                <div className="bg-gray-50 p-3 rounded-lg space-y-2">
                   <div className="flex justify-between items-center">
                    <span>Total Games:</span>
                    <span className="text-[#E2136E]">{stats.totalGamesPlayed}</span>
                   </div>
                   <div className="flex justify-between items-center">
                    <span>Wins:</span>
                    <span className="text-green-600">{stats.lifetimeWins}</span>
                   </div>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                   <span>Show Leaderboard on Home</span>
                   <button 
                     onClick={() => setSettings(s => ({...s, isLbVisible: !s.isLbVisible}))}
                     className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${settings.isLbVisible ? 'bg-green-500' : 'bg-gray-300'}`}
                   >
                     <div className={`w-4 h-4 bg-white rounded-full transition-transform ${settings.isLbVisible ? 'translate-x-6' : ''}`} />
                   </button>
                </div>

                <button 
                  onClick={downloadExcel}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 border border-green-300"
                >
                   <Download size={18}/> Download Data (Excel/CSV)
                </button>

                <div className="flex justify-between items-center">
                  <span>Difficulty (Items to Pack):</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSettings(s => ({...s, itemsToPack: Math.max(5, s.itemsToPack - 1)}))} className="w-8 h-8 bg-gray-200 rounded">-</button>
                    <span className="w-4 text-center">{settings.itemsToPack}</span>
                    <button onClick={() => setSettings(s => ({...s, itemsToPack: Math.min(7, s.itemsToPack + 1)}))} className="w-8 h-8 bg-gray-200 rounded">+</button>
                  </div>
                </div>
                <p className="text-xs text-gray-500 font-normal mt-[-8px] mb-2">
                   5/6 items = 15 tray items. 7 items = 20 tray items.
                </p>
                
                <div className="flex justify-between items-center">
                  <span>Game Time (Seconds):</span>
                  <input 
                    type="number" 
                    min={10} max={120}
                    value={settings.gameDuration}
                    onChange={(e) => setSettings({...settings, gameDuration: parseInt(e.target.value) || 20})}
                    className="w-16 p-2 border rounded text-center"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <span>Max Wrong Picks:</span>
                  <input 
                    type="number" 
                    min={1} max={20}
                    value={settings.maxWrongPicks}
                    onChange={(e) => setSettings({...settings, maxWrongPicks: parseInt(e.target.value)})}
                    className="w-16 p-2 border rounded text-center"
                  />
                </div>

                <div className="pt-2 border-t mt-4">
                   <label className="block mb-1 text-xs uppercase text-gray-400">Change Admin Code</label>
                   <input 
                    type="text" 
                    placeholder="New code"
                    className="w-full p-2 border rounded"
                    onBlur={(e) => {
                       if(e.target.value.trim()) {
                         localStorage.setItem('packngo_secret', e.target.value.trim());
                         setSettings({...settings, secretCode: e.target.value.trim()});
                       }
                    }}
                   />
                </div>

                <div className="space-y-2">
                  <button 
                    onClick={() => {
                      if(confirm('Reset your personal gameplay stats?')) {
                        LeaderboardService.resetStats();
                        setStats({lifetimeWins:0, totalGamesPlayed:0});
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 border-2 border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 text-xs font-bold"
                  >
                    <Trash2 size={14}/> Reset Game Data (Stats)
                  </button>

                  <button 
                    onClick={() => {
                      if(confirm('Reset ALL leaderboard data? This cannot be undone.')) {
                        LeaderboardService.resetAll().then(() => {
                          setStats({lifetimeWins:0, totalGamesPlayed:0});
                          setLeaderboardData([]);
                          alert('Data cleared.');
                        });
                      }
                    }}
                    className="w-full py-2 border-2 border-red-100 text-red-500 rounded-lg hover:bg-red-50 text-xs"
                  >
                    Reset Global Leaderboard
                  </button>
                </div>

              </div>
              
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setShowSettingsModal(false)}
                  className="px-6 py-3 rounded-xl bg-[#E2136E] text-white font-bold shadow-[0_4px_0_#B60F58]"
                >
                  Save & Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// 4. GAME VIEW
const GameView = ({ 
  playerName, 
  destination, 
  settings, 
  onExit,
  onFinish
}: { 
  playerName: string, 
  destination: Destination, 
  settings: GameSettings, 
  onExit: () => void,
  onFinish: () => void
}) => {
  const [gameState, setGameState] = useState<'brief' | 'playing' | 'finished' | 'promo'>('brief');
  const [packedItems, setPackedItems] = useState<Set<string>>(new Set());
  const [neededItems, setNeededItems] = useState<Set<string>>(new Set());
  const [availableItems, setAvailableItems] = useState<Item[]>([]);
  const [wrongs, setWrongs] = useState(0);
  const [timer, setTimer] = useState(settings.gameDuration);
  const [startTime, setStartTime] = useState(0);
  const [finalTimeMs, setFinalTimeMs] = useState(0);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Store the action intended after the promo (exit or play again)
  const [nextAction, setNextAction] = useState<(() => void) | null>(null);
  
  // --- INITIALIZATION ---
  useEffect(() => {
    const requiredCount = Math.max(0, settings.itemsToPack - 1); // Ensure non-negative
    
    // 1. SELECT NEEDED ITEMS
    // Always include wallet, then pick remaining from destination pool
    const poolIds = [...destination.pool];
    const shuffledPool = poolIds.sort(() => Math.random() - 0.5);
    const selectedPoolIds = shuffledPool.slice(0, requiredCount);
    
    const neededIds = ['wallet', ...selectedPoolIds];
    const neededSet = new Set(neededIds);
    setNeededItems(neededSet);

    // 2. FILL TRAY WITH DISTRACTORS
    // Logic: 7 items -> 20 tray. 5 or 6 items -> 15 tray.
    const totalTraySize = settings.itemsToPack >= 7 ? 20 : 15;
    
    // Get all potential distractors (Items NOT in neededSet)
    const distractorCandidates = ALL_ITEMS.filter(i => !neededSet.has(i.id));
    const shuffledCandidates = distractorCandidates.sort(() => Math.random() - 0.5);
    
    const numberOfDistractorsNeeded = Math.max(0, totalTraySize - neededIds.length);
    const selectedDistractors = shuffledCandidates.slice(0, numberOfDistractorsNeeded);
    
    // Combine Needed + Distractors
    const finalTrayIds = [...neededIds, ...selectedDistractors.map(d => d.id)];
    
    // Map IDs back to objects and Shuffle final tray
    const finalTrayItems = finalTrayIds
        .map(id => ALL_ITEMS.find(i => i.id === id))
        .filter((i): i is Item => !!i)
        .sort(() => Math.random() - 0.5);
    
    setAvailableItems(finalTrayItems);
  }, [destination, settings.itemsToPack]);

  // --- TIMER LOOP ---
  useEffect(() => {
    let interval: number;
    if (gameState === 'playing') {
      interval = window.setInterval(() => {
        const now = Date.now();
        const elapsed = (now - startTime) / 1000;
        const remaining = Math.max(0, settings.gameDuration - elapsed); 
        
        setTimer(remaining);
        
        if (remaining <= 0) {
          handleFinish(false, true);
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [gameState, startTime, settings.gameDuration]);

  // --- HANDLERS ---
  const startGame = () => {
    audio.click();
    setStartTime(Date.now());
    setGameState('playing');
  };

  const handlePack = (itemId: string) => {
    if (packedItems.has(itemId) || gameState !== 'playing') return;

    if (neededItems.has(itemId)) {
      audio.correct();
      const newPacked = new Set(packedItems).add(itemId);
      setPackedItems(newPacked);
      
      const neededArray = Array.from(neededItems);
      const allPacked = neededArray.every(id => newPacked.has(id));
      
      if (allPacked) {
        handleFinish(true, false);
      }
    } else {
      audio.wrong();
      const newWrongs = wrongs + 1;
      setWrongs(newWrongs);
      
      if (newWrongs >= settings.maxWrongPicks) {
        handleFinish(false, false);
      }
    }
  };

  const handleFinish = async (isWin: boolean, timeOut: boolean) => {
    setSuccess(isWin);
    const endTime = Date.now();
    const duration = endTime - startTime;
    setFinalTimeMs(duration);
    setGameState('finished');
    
    if (isWin) {
      audio.finish();
    } else {
      audio.timesUp();
    }

    LeaderboardService.incrementStats(isWin);

    if (isWin) {
      setIsSubmitting(true);
      const entry: LeaderboardEntry = {
        id: crypto.randomUUID(),
        name: playerName,
        destId: destination.id,
        timeMs: duration,
        timestamp: new Date().toISOString()
      };
      await LeaderboardService.submitScore(entry);
      onFinish();
      setIsSubmitting(false);
    } else {
        onFinish();
    }
  };

  // Intercept exit/restart to show promo
  const handlePromoTransition = (action: () => void) => {
    setNextAction(() => action);
    setGameState('promo');
  };

  const formattedTimer = timer.toFixed(2).replace('.', ':');

  // --- RENDER ---
  const isLargeTray = availableItems.length > 15;
  const gridRowsClass = isLargeTray ? 'grid-rows-5' : 'grid-rows-4';

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] relative">
      {/* Game Header */}
      <div className="bg-white p-3 shadow-sm flex items-end justify-between border-b border-gray-100 z-10 shrink-0">
         <div className="flex gap-4 text-sm font-bold">
            <div className="bg-white border-2 border-[#ffe4f2] px-3 py-1.5 rounded-xl shadow-sm">
               <span className="block text-[10px] text-[#B60F58] uppercase tracking-wider">Timer</span>
               <span className="text-xl font-mono">{formattedTimer}</span>
            </div>
            <div className="bg-white border-2 border-[#ffe4f2] px-3 py-1.5 rounded-xl shadow-sm">
               <span className="block text-[10px] text-[#B60F58] uppercase tracking-wider">Packed</span>
               <span className="text-xl">{packedItems.size} / {neededItems.size}</span>
            </div>
         </div>
         <button onClick={() => setAvailableItems(items => [...items].sort(() => Math.random() - 0.5))} className="p-2 bg-gray-100 rounded-lg text-gray-500 hover:bg-gray-200">
           <RefreshCcw size={18}/>
         </button>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex flex-col p-3 overflow-hidden">
        {/* Item Tray - Non-scrollable, fit to screen */}
        <div className="flex-1 mb-2 overflow-hidden flex flex-col min-h-0">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 shrink-0 text-center">Tap items to pack</h3>
            <div className={`grid grid-cols-4 ${gridRowsClass} gap-2 h-full`}>
                {availableItems.map(item => {
                    const isPacked = packedItems.has(item.id);
                    return (
                        <button 
                            key={item.id}
                            disabled={isPacked}
                            onClick={() => handlePack(item.id)}
                            className={`
                                relative flex flex-col items-center justify-center p-1 rounded-xl border-2 transition-all duration-100 w-full h-full
                                shadow-sm
                                ${isPacked ? 'opacity-0 pointer-events-none' : 'bg-white border-gray-100 hover:border-pink-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95'}
                            `}
                        >
                           <div className="h-1/2 flex items-end justify-center pb-1 w-full shrink-0 pointer-events-none opacity-90">
                              <div className="w-8 h-8 object-contain flex items-center justify-center">
                                {Icons[item.icon]}
                              </div>
                           </div>
                           <div className="h-1/2 flex items-start justify-center pt-1 w-full">
                              <span className="text-[9px] font-bold text-center leading-tight text-gray-600 pointer-events-none w-full line-clamp-2 px-1">{item.label}</span>
                           </div>
                        </button>
                    )
                })}
            </div>
        </div>

        {/* Suitcase (Drop Zone / Visual) */}
        <div className="shrink-0 relative mt-auto">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Suitcase</h3>
            <div className={`
                relative min-h-[180px] bg-gradient-to-br from-[#c19a6b] via-[#a67c52] to-[#8b6f47]
                rounded-xl border-[6px] border-[#6b5d4f] shadow-xl p-4
                transition-transform duration-200
                ${gameState === 'playing' ? 'animate-none' : ''}
            `}>
                {/* Suitcase details */}
                <div className="absolute inset-[6px] border-2 border-[#d4af77]/30 rounded-lg pointer-events-none" />
                <div className="absolute top-[-18px] left-1/2 -translate-x-1/2 w-32 h-6 bg-gradient-to-b from-[#8b6f47] to-[#6b5d4f] border-[3px] border-[#5a4a3a] border-b-0 rounded-t-2xl" />
                
                {/* Packed Content */}
                <div className="relative z-10 grid grid-cols-2 gap-2 pt-6 content-start w-full overflow-y-auto max-h-[140px] pr-1 no-scrollbar">
                    {Array.from(packedItems).map(id => {
                        const item = ALL_ITEMS.find(i => i.id === id);
                        const isCorrect = neededItems.has(id);
                        return (
                            <div key={id} className={`
                                flex items-center gap-2 px-2 py-1.5 rounded-lg border shadow-sm w-full
                                ${isCorrect ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200 animate-shake'}
                            `}>
                                <div className="w-5 h-5 shrink-0 flex items-center justify-center">{Icons[item?.icon || '']}</div>
                                <span className="text-[10px] font-bold truncate leading-tight flex-1">{item?.label}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
      </div>
    
      {/* --- OVERLAYS --- */}

      {/* BRIEFING MODAL */}
      {gameState === 'brief' && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-pulse-custom">
            <h3 className="text-xl font-black text-gray-800 mb-2">Trip Briefing</h3>
            <div className="text-gray-600 mb-4 font-medium text-sm">
               <strong className="block text-gray-900 mb-1">{destination.name}</strong>
               {destination.blurb}
            </div>
            
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Memorize these {neededItems.size} items:</p>
            <div className="grid grid-cols-5 gap-2 mb-6">
              {Array.from(neededItems).map(id => {
                  const item = ALL_ITEMS.find(i => i.id === id);
                  return (
                      <div key={id} className="flex flex-col items-center justify-center p-1 bg-white border border-gray-200 rounded-xl h-24 w-full shadow-sm gap-1">
                          <div className="w-8 h-8 flex items-center justify-center text-gray-800 opacity-90">
                              {Icons[item?.icon || '']}
                          </div>
                          <span className="text-[9px] text-center font-bold text-gray-600 leading-tight px-1 line-clamp-2">
                              {item?.label}
                          </span>
                      </div>
                  )
              })}
            </div>

            <div className="bg-pink-50 border-2 border-pink-200 p-3 rounded-xl text-xs font-bold text-pink-800 mb-6 leading-relaxed">
               Find them among the others in the tray and select them to pack in your luggage.
               <div className="mt-2 pt-2 border-t border-pink-200/50 flex justify-between opacity-80">
                  <span>Time Limit: {settings.gameDuration}s</span>
                  <span>Max Mistakes: {settings.maxWrongPicks}</span>
               </div>
            </div>

            <div className="flex justify-between">
              <button onClick={onExit} className="px-4 py-2 font-bold text-gray-500 hover:text-gray-800">Cancel</button>
              <button onClick={startGame} className="px-6 py-3 bg-[#E2136E] text-white font-bold rounded-xl shadow-[0_4px_0_#B60F58] active:translate-y-[1px] active:shadow-[0_2px_0_#B60F58]">Let's Pack</button>
            </div>
          </div>
        </div>
      )}

      {/* FINISH MODAL */}
      {gameState === 'finished' && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className={`
                relative bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl text-center overflow-hidden
                border-[5px] ${success ? 'border-green-500 shadow-green-500/20' : 'border-red-500 shadow-red-500/20'}
            `}>
                <div className="absolute inset-0 opacity-10 pointer-events-none filter saturate-[1.2]">
                    {Scenes[destination.id as keyof typeof Scenes]}
                </div>

                <div className="relative z-10">
                    <h2 className="text-2xl font-black mb-1">
                        {success ? 'Well Done! 🧳' : 'Time Up!'}
                    </h2>
                    <p className="text-sm font-medium text-gray-600 mb-6">
                        {success ? destination.tone.win : destination.tone.lose}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-white border rounded-xl p-3 shadow-sm">
                            <span className="block text-xs text-gray-400 uppercase font-bold">Time</span>
                            <span className="text-xl font-mono font-bold text-gray-800">{(finalTimeMs/1000).toFixed(2)}s</span>
                        </div>
                        <div className="bg-white border rounded-xl p-3 shadow-sm">
                            <span className="block text-xs text-gray-400 uppercase font-bold">Wrong Picks</span>
                            <span className="text-xl font-mono font-bold text-gray-800">{wrongs}</span>
                        </div>
                    </div>

                    {success && (
                        <div className="mb-6 p-2 bg-green-50 text-green-700 text-xs font-bold rounded-lg flex items-center justify-center gap-2">
                            {isSubmitting ? 'Submitting Score...' : (
                                <>
                                    <Award size={16} /> Score saved!
                                </>
                            )}
                        </div>
                    )}

                    <div className="flex gap-3 justify-center">
                        <button 
                            onClick={() => handlePromoTransition(onExit)}
                            className="px-5 py-3 rounded-xl border-2 border-gray-200 font-bold text-gray-600 hover:bg-gray-50"
                        >
                            Home
                        </button>
                        <button 
                            onClick={() => handlePromoTransition(onExit)} 
                            className="px-8 py-3 rounded-xl bg-[#E2136E] text-white font-bold shadow-[0_4px_0_#B60F58] active:translate-y-[1px] active:shadow-[0_2px_0_#B60F58]"
                        >
                            Play Again
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* PROMO BANNER MODAL */}
      {gameState === 'promo' && (
        <div className="absolute inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm animate-pulse-custom">
            {/* Close Button */}
            <button 
                onClick={() => nextAction && nextAction()} 
                className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full text-gray-800 font-bold shadow-lg flex items-center justify-center z-20 border-2 border-gray-100"
            >
                ✕
            </button>
            {/* Banner Image */}
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
                <img 
                    src="./assets/tt_story.png" 
                    alt="Story" 
                    className="w-full h-auto object-cover"
                />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}