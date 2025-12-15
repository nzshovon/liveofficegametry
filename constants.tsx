import React from 'react';
import { Destination, Item } from './types';

// --- VISUAL ASSETS (Ported from Original SVG strings) ---

export const Scenes = {
  beach: (
    <svg className="w-full h-full object-cover" viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#bfefff"/><stop offset="100%" stopColor="#eafcff"/></linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffe3ad"/><stop offset="100%" stopColor="#ffd189"/></linearGradient>
      </defs>
      <rect width="320" height="120" fill="url(#skyb)"/>
      <circle cx="260" cy="24" r="12" fill="#ffd56a" opacity=".9"/>
      <path d="M0 86 Q80 80 160 86 T320 86 V120 H0 Z" fill="#a7e9ff" opacity=".7"/>
      <path d="M0 92 Q80 86 160 92 T320 92 V120 H0 Z" fill="#93ddff" opacity=".9"/>
      <path d="M0 102 Q80 98 160 102 T320 102 V120 H0 Z" fill="url(#sand)"/>
      <g opacity=".9">
        <rect x="76" y="60" width="2" height="30" fill="#a16207"/>
        <path d="M60 60 l20 -25 l20 25 z" fill="#f59e0b"/>
      </g>
    </svg>
  ),
  tea: (
    <svg className="w-full h-full object-cover" viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d4ffe9"/><stop offset="100%" stopColor="#f0fffb"/></linearGradient>
      </defs>
      <rect width="320" height="120" fill="url(#skyt)"/>
      <path d="M0 96 Q60 74 120 96 T240 96 T320 96 V120 H0 Z" fill="#86efac"/>
      <path d="M-20 110 Q40 88 100 110 T220 110 T340 110 V120 H-20 Z" fill="#22c55e" opacity=".6"/>
      <g stroke="#10b981" strokeLinecap="round"><line x1="36" y1="20" x2="46" y2="30"/><line x1="60" y1="22" x2="70" y2="32"/><line x1="84" y1="20" x2="94" y2="30"/></g>
    </svg>
  ),
  hills: (
    <svg className="w-full h-full object-cover" viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="120" fill="#eef2ff"/>
      <path d="M0 110 L45 68 L85 96 L130 54 L175 84 L220 62 L260 90 L320 112 V120 H0 Z" fill="#a5b4fc"/>
      <g fill="#6366f1" opacity=".9"><circle cx="42" cy="26" r="2"/><circle cx="62" cy="22" r="1.7"/><circle cx="84" cy="28" r="1.3"/></g>
    </svg>
  ),
  haor: (
    <svg className="w-full h-full object-cover" viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c7f3ff"/><stop offset="100%" stopColor="#eaffff"/></linearGradient>
      </defs>
      <rect width="320" height="120" fill="url(#skyh)"/>
      <path d="M0 92 Q60 86 120 92 T240 92 T320 92 V120 H0 Z" fill="#b3eaff"/>
      <g><path d="M120 90 l22 -10 28 10 z" fill="#7c3aed" opacity=".85"/><rect x="148" y="72" width="2" height="12" fill="#7c3aed"/><path d="M150 72 l10 6 l-10 6 z" fill="#E2136E" opacity=".9"/></g>
      <g fill="#22c55e" opacity=".8"><circle cx="36" cy="106" r="3"/><circle cx="44" cy="104" r="2"/><circle cx="52" cy="106" r="3"/></g>
    </svg>
  )
};

const IconWrap = ({ children }: { children?: React.ReactNode }) => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
    {children}
  </svg>
);

export const Icons: Record<string, React.ReactNode> = {
  wallet: (
    <IconWrap>
      <rect x="14" y="8" rx="8" ry="8" width="36" height="48" fill="#E2136E" stroke="#B60F58" strokeWidth="2"/>
      <rect x="16" y="12" width="32" height="40" rx="6" ry="6" fill="#ff4fa0" opacity=".15"/>
      <g>
        <rect x="18" y="18" width="28" height="28" rx="4" fill="#E2136E"/>
        {/* Replaced money sign with wallet-ui from assets */}
        <image href="./assets/wallet-ui.png" x="18" y="18" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
      </g>
    </IconWrap>
  ),
  sunscreen: (<IconWrap><rect x="18" y="10" rx="6" ry="6" width="28" height="44" fill="#FFB020" stroke="#CC8A18" strokeWidth="2"/><circle cx="32" cy="32" r="6" fill="#fff"/><path d="M22 18h20" stroke="#fff" strokeWidth="3"/></IconWrap>),
  sunglasses: (<IconWrap><rect x="10" y="26" width="18" height="12" rx="6" fill="#111"/><rect x="36" y="26" width="18" height="12" rx="6" fill="#111"/><rect x="28" y="28" width="8" height="4" fill="#444"/><path d="M10 26h18M36 26h18" stroke="#6b7280" strokeWidth="3"/></IconWrap>),
  shorts: (<IconWrap><path d="M12 14h40l-6 22H34l-2-4-2 4H18L12 14z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2"/></IconWrap>),
  sandals: (<IconWrap><path d="M8 36c10-8 28-8 48 0v6H8v-6z" fill="#F59E0B" stroke="#B45309" strokeWidth="2"/></IconWrap>),
  raincoat: (<IconWrap><path d="M20 10h24l10 18v24H10V28l10-18z" fill="#34D399" stroke="#059669" strokeWidth="2"/></IconWrap>),
  umbrella: (<IconWrap><path d="M32 10a22 22 0 0122 32H10A22 22 0 0132 10z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2"/><path d="M32 32v16a6 6 0 0012 0" stroke="#1F2937" strokeWidth="3"/></IconWrap>),
  walkshoes: (<IconWrap><path d="M8 38l12-8 10 8 18 2v8H8v-10z" fill="#9CA3AF" stroke="#4B5563" strokeWidth="2"/></IconWrap>),
  repellent: (<IconWrap><rect x="22" y="12" width="20" height="40" rx="6" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2"/><rect x="26" y="18" width="12" height="14" fill="#fff"/><circle cx="32" cy="40" r="3" fill="#DC2626"/></IconWrap>),
  camera: (<IconWrap><rect x="8" y="18" width="48" height="30" rx="6" fill="#111827"/><circle cx="32" cy="33" r="10" fill="#1F2937" stroke="#93C5FD" strokeWidth="3"/><rect x="20" y="14" width="12" height="8" rx="3" fill="#6B7280"/></IconWrap>),
  hikeboots: (<IconWrap><path d="M10 36h22l10 8h12v8H10v-16z" fill="#F59E0B" stroke="#B45309" strokeWidth="2"/></IconWrap>),
  backpack: (<IconWrap><rect x="16" y="12" width="32" height="40" rx="10" fill="#A78BFA" stroke="#7C3AED" strokeWidth="2"/><rect x="20" y="24" width="24" height="14" rx="6" fill="#DDD6FE"/></IconWrap>),
  jacket: (<IconWrap><path d="M20 10h24l10 18v26H10V28l10-18z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2"/></IconWrap>),
  flashlight: (<IconWrap><path d="M18 10h28l-8 10v22l-12 12V20L18 10z" fill="#FCD34D" stroke="#F59E0B" strokeWidth="2"/></IconWrap>),
  firstaid: (<IconWrap><rect x="8" y="18" width="48" height="30" rx="8" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2"/><path d="M32 22v22M21 33h22" stroke="#fff" strokeWidth="6"/></IconWrap>),
  hat: (<IconWrap><ellipse cx="32" cy="44" rx="22" ry="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2"/><rect x="22" y="22" width="20" height="16" rx="6" fill="#F59E0B"/></IconWrap>),
  towel: (<IconWrap><rect x="18" y="12" width="28" height="40" rx="6" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2"/><path d="M22 18h20M22 28h20M22 38h20" stroke="#fff" strokeWidth="3"/></IconWrap>),
  map: (<IconWrap><path d="M8 16l16-6 16 6 16-6v36l-16 6-16-6-16 6V16z" fill="#BBF7D0" stroke="#059669" strokeWidth="2"/></IconWrap>),
  powerbank: (<IconWrap><rect x="18" y="10" width="28" height="44" rx="10" fill="#E9D5FF" stroke="#7C3AED" strokeWidth="2"/><path d="M32 18l-6 12h12l-6 12" stroke="#7C3AED" strokeWidth="3"/></IconWrap>),
  lifejacket: (<IconWrap><path d="M18 10h28l8 14v28H10V24l8-14z" fill="#fb923c" stroke="#ea580c" strokeWidth="2"/><path d="M28 10v44M36 10v44" stroke="#fff" strokeWidth="3" opacity=".8"/></IconWrap>),
  drybag: (<IconWrap><path d="M18 14h28l4 8v30H14V22l4-8z" fill="#22d3ee" stroke="#0891b2" strokeWidth="2"/><rect x="22" y="18" width="20" height="6" rx="2" fill="#0ea5e9"/></IconWrap>),
  watershoes: (<IconWrap><path d="M8 40c10-8 22-8 40 0l8 2v8H8v-10z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2"/></IconWrap>),
  water: (<IconWrap><rect x="24" y="10" width="16" height="30" rx="6" fill="#93c5fd" stroke="#3b82f6" strokeWidth="2"/><rect x="26" y="12" width="12" height="8" rx="2" fill="#60a5fa"/><rect x="26" y="40" width="12" height="12" rx="3" fill="#1d4ed8"/><circle cx="32" cy="34" r="3" fill="#eff6ff"/></IconWrap>)
};

export const ALL_ITEMS: Item[] = [
  {id:'wallet', label:'Wallet', icon:'wallet'},
  {id:'sunscreen', label:'Sunscreen', icon:'sunscreen'},
  {id:'sunglasses', label:'Sunglasses', icon:'sunglasses'},
  {id:'shorts', label:'Shorts', icon:'shorts'},
  {id:'sandals', label:'Sandals', icon:'sandals'},
  {id:'raincoat', label:'Raincoat', icon:'raincoat'},
  {id:'umbrella', label:'Umbrella', icon:'umbrella'},
  {id:'walkshoes', label:'Walking Shoes', icon:'walkshoes'},
  {id:'repellent', label:'Mosquito Cream', icon:'repellent'},
  {id:'camera', label:'Camera', icon:'camera'},
  {id:'hikeboots', label:'Hiking Boots', icon:'hikeboots'},
  {id:'backpack', label:'Backpack', icon:'backpack'},
  {id:'jacket', label:'Warm Jacket', icon:'jacket'},
  {id:'flashlight', label:'Flashlight', icon:'flashlight'},
  {id:'firstaid', label:'First Aid', icon:'firstaid'},
  {id:'hat', label:'Sun Hat', icon:'hat'},
  {id:'towel', label:'Beach Towel', icon:'towel'},
  {id:'map', label:'Map', icon:'map'},
  {id:'powerbank', label:'Power Bank', icon:'powerbank'},
  {id:'lifejacket', label:'Life Jacket', icon:'lifejacket'},
  {id:'drybag', label:'Dry Bag', icon:'drybag'},
  {id:'watershoes', label:'Water Shoes', icon:'watershoes'},
  {id:'water', label:'Water Bottle', icon:'water'}
];

export const DESTINATIONS: Destination[] = [
  { 
    id:'beach', 
    name:'Beach — Cox’s Bazar', 
    blurb:'Sun, surf, and sandy toes. Pack light & sun-safe!', 
    pool:['sunscreen','sunglasses','shorts','sandals','towel','hat','water'],
    tone: { win:`Beach mode: packed and ready to splash!`, lose:`The tide won this round — repack for the waves!` }
  },
  { 
    id:'tea', 
    name:'Tea Estates — Sylhet', 
    blurb:'Lush greenery & drizzle. Think rain-ready & comfy.', 
    pool:['raincoat','umbrella','walkshoes','repellent','camera','water','hat'],
    tone: { win:`Mist & green waves — you packed like a pro.`, lose:`Oops — drizzle caught you. Try a rain-ready pack!` }
  },
  { 
    id:'hills', 
    name:'Hills — Bandarban', 
    blurb:'Trails & cool nights. Go sturdy & outdoorsy.', 
    pool:['hikeboots','backpack','jacket','flashlight','firstaid','map','powerbank','water'],
    tone: { win:`Trail-ready! Hills can’t stop you.`, lose:`The hills were steep today — repack sturdier!` }
  },
  { 
    id:'haor', 
    name:'Haor — Sunamganj', 
    blurb:'Open waters & boat rides. Stay dry, stay safe.', 
    pool:['raincoat','lifejacket','drybag','watershoes','camera','water','hat'],
    tone: { win:`All aboard — haor-safe & splash-ready!`, lose:`Boat’s leaving — pack dry & safe next time!` }
  }
];