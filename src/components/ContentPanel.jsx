'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import ExactAudioPlayer from './Player';
import JennyStyleCard from './Cards';
import PersonAddRounded from '@mui/icons-material/PersonAddRounded';
import EmojiEmotionsRounded from '@mui/icons-material/EmojiEmotionsRounded';
import MoreHorizRounded from '@mui/icons-material/MoreHorizRounded';

const SearchIconCustom = () => (
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2.5" />
  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
 </svg>
);
const ShareIconCustom = () => (
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="2.5" />
  <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2.5" />
  <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="2.5" />
  <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke="currentColor" strokeWidth="2.5" />
 </svg>
);
const ClipboardIconCustom = () => (
 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  <rect x="8" y="2" width="8" height="4" rx="1" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
 </svg>
);

const getSpeakerColor = (speaker) => {
 if (speaker === 'Nixtio') return '#3b82f6';
 if (speaker?.includes('Jenny')) return '#f97316';
 if (speaker?.includes('Kate')) return '#10b981';
 return '#64748b';
};

const transcriptData = [
 { speaker: 'Jenny Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', avatarType: 'img', time: '00:02:48', active: false, dim: false, text: "Before we dive into the visuals, can everyone confirm they've reviewed the brief from last Tuesday?" },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:03:10', active: true, dim: false, text: 'Yes — I went through it this morning. The main gaps I noticed are around the target audience definition and the messaging hierarchy.' },
 { speaker: 'Kate Walter', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120', avatarType: 'img', time: '00:03:44', active: false, dim: false, text: "Same here. I think the tone section needs a revisit — it feels a bit too corporate for the demographic we're targeting." },
 { speaker: 'Jenny Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', avatarType: 'img', time: '00:04:11', active: false, dim: false, text: 'Wait — are we sticking to the current brand guide or making changes?' },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:04:35', active: true, dim: false, aiTag: true, text: "For now, let's stick with the current style. It'll keep us on schedule. We can always adjust later. I'll prepare a communication plan and timeline so everyone knows what's expected." },
 { speaker: 'Kate Walter', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120', avatarType: 'img', time: '00:04:58', active: false, dim: false, text: 'That makes sense. Should we also loop in the content team before Wednesday, or is that too early?' },
 { speaker: 'Jenny Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', avatarType: 'img', time: '00:05:17', active: false, dim: false, text: "Okay, I'll send a prototype by Wednesday then." },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:05:33', active: true, dim: false, text: "Wednesday works. Make sure the prototype includes the homepage, product page, and the checkout flow — those are the three screens the client specifically asked to review." },
 { speaker: 'Kate Walter', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120', avatarType: 'img', time: '00:05:49', active: false, dim: false, text: "Great. Once I see the design, I'll double-check it against the brand guide and share comments." },
 { speaker: 'Jenny Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', avatarType: 'img', time: '00:06:05', active: false, dim: false, text: 'Do you want me to set up a review session in Figma or just share the file directly?' },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:06:21', active: true, dim: false, text: "Let's use Figma so everyone can leave inline comments. It'll be much cleaner than email threads." },
 { speaker: 'Kate Walter', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120', avatarType: 'img', time: '00:06:29', active: false, dim: true, text: "Agreed. And I'll tag everyone once the link is live so we all get notified." },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:06:47', active: false, dim: true, text: "Perfect, then action items are clear: Jenny finalizes the layout, Kate reviews against brand, and I'll set the client review for Friday afternoon." },
 { speaker: 'Jenny Wilson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', avatarType: 'img', time: '00:07:02', active: false, dim: true, text: 'Sounds good. One last thing — should the prototype be in light mode, dark mode, or both?' },
 { speaker: 'Jenny & Kate', avatarType: 'multiple', avatars: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120'], time: '00:07:18', active: false, dim: true, text: 'Both, if possible. The client mentioned they want to see how it adapts. But light mode is the priority.' },
 { speaker: 'Nixtio', avatarType: 'initial', initial: 'N', time: '00:07:35', active: false, dim: true, text: "Noted. Let's wrap up here. Thanks everyone — great session. I'll send a summary with action items after this call." },
];

const ContentPanel = () => {
 const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
 const [hoveredRowIndex, setHoveredRowIndex] = useState(null);
 const [pinnedJenny, setPinnedJenny] = useState(false);
 const [pinnedKate, setPinnedKate] = useState(false);
 const [pinnedNixtio, setPinnedNixtio] = useState(false);
 const containerRef = useRef(null);
 const scrollRef = useRef(null);
 const rowRefs = useRef({});

 // Track highlight position as a single sliding element
 const [highlightPos, setHighlightPos] = useState({ top: 0, height: 0, visible: false, color: '#64748b' });

 const measureRow = useCallback((idx, speaker) => {
  if (idx === null || !rowRefs.current[idx] || !scrollRef.current) {
   setHighlightPos(prev => ({ ...prev, visible: false }));
   return;
  }
  const row = rowRefs.current[idx];
  const top = row.offsetTop;
  const height = row.offsetHeight;
  setHighlightPos({ top, height, visible: true, color: getSpeakerColor(speaker) });
 }, []);

 useEffect(() => {
  if (hoveredRowIndex !== null) {
   const item = transcriptData[hoveredRowIndex];
   measureRow(hoveredRowIndex, item?.speaker);
  } else {
   setHighlightPos(prev => ({ ...prev, visible: false }));
  }
 }, [hoveredRowIndex, measureRow]);

 return (
  <>
   <Box ref={containerRef} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', boxSizing: 'border-box', p: 2, position: 'relative' }}>
    <Box sx={{ position: 'relative', backgroundColor: '#ffffff', borderRadius: 5, width: '100%', height: '100%', boxShadow: '0 30px 70px rgba(175,175,175,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
     {/* Header Row */}
     <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 4, py: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
       <Typography variant="h1" sx={{ fontSize: '24px', fontWeight: 700, color: '#1a1d24' }}>Kick-Off Meeting</Typography>
       <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '24px', px: '12px', py: '6px' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 700, color: '#4a5568' }}>Record</Typography>
        <Box sx={{ width: 15, height: 15, borderRadius: '50%', backgroundColor: '#ef4444' }} />
       </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
       <Box sx={{ display: 'flex', alignItems: 'center', backgroundColor: '#f1f3f7', borderRadius: '24px', px: '16px', py: '10px', width: 180, color: '#94a3b8' }}>
        <SearchIconCustom />
        <Typography sx={{ fontSize: '12px', fontWeight: 500, ml: '10px', color: '#94a3b8' }}>Search for ...</Typography>
       </Box>
       <Box sx={{ width: 38, height: 38, borderRadius: '50%', backgroundColor: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', '&:hover': { backgroundColor: '#2563eb' } }}>
        <ShareIconCustom />
       </Box>
       <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#111827', color: '#fff', borderRadius: '24px', px: '20px', py: '10px', cursor: 'pointer', '&:hover': { backgroundColor: '#1f2937' } }}>
        <ClipboardIconCustom />
        <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>Add to Tasks</Typography>
       </Box>
      </Box>
     </Box>

     {/* Transcript Feed */}
     <Box ref={scrollRef} sx={{
      flex: 1, overflowY: 'auto', scrollBehavior: 'smooth', px: '110px', pt: '32px', pb: '180px',
      display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: 1500, mx: 'auto', position: 'relative',
      scrollbarWidth: 'none', msOverflowStyle: 'none', '&::-webkit-scrollbar': { display: 'none' },
     }}>

      {/* SINGLE SMOOTH SLIDING HIGHLIGHT — never unmounts, just moves */}
      <motion.div
       animate={{
        y: highlightPos.top,
        height: highlightPos.height,
        opacity: highlightPos.visible ? 1 : 0,
       }}
       transition={{ type: 'spring', stiffness: 400, damping: 32 }}
       style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        borderRadius: 20,
        backgroundColor: 'rgba(241,243,247,0.65)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.01)',
        pointerEvents: 'none',
        zIndex: 0,
        display: 'flex',
        alignItems: 'center',
       }}
      >

      </motion.div>

      {transcriptData.map((item, idx) => (
       <Box
        key={idx}
        ref={el => { rowRefs.current[idx] = el; }}
        onMouseEnter={() => { setHoveredSpeaker(item.speaker); setHoveredRowIndex(idx); }}
        onMouseLeave={() => { setHoveredSpeaker(null); setHoveredRowIndex(null); }}
        sx={{
         display: 'flex', alignItems: 'flex-start', gap: '14px', p: 1.5, mx: -1.5,
         borderRadius: '20px', position: 'relative', zIndex: 1, cursor: 'pointer',
        }}
       >
        {item.avatarType === 'multiple' ? (
         <Box sx={{ display: 'flex', position: 'relative', width: 36, height: 36, flexShrink: 0, mt: '22px' }}>
          <Avatar src={item.avatars[0]} sx={{ width: 24, height: 24, border: '2px solid #fff', position: 'absolute', top: 0, left: 0, zIndex: 2 }} />
          <Avatar src={item.avatars[1]} sx={{ width: 24, height: 24, border: '2px solid #fff', position: 'absolute', bottom: 0, right: 0, zIndex: 1 }} />
         </Box>
        ) : item.avatarType === 'img' ? (
         <Avatar src={item.avatar} sx={{ width: 36, height: 36, flexShrink: 0, mt: '22px' }} />
        ) : (
         <Box sx={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 13, flexShrink: 0, mt: '22px' }}>{item.initial}</Box>
        )}
        <Box sx={{ flex: 1, minWidth: 0 }}>
         <Typography sx={{ fontSize: '10.5px', fontWeight: 700, color: item.avatarType === 'initial' ? '#374151' : '#b0b8c8', letterSpacing: '0.07em', textTransform: 'uppercase', mb: '4px' }}>{item.speaker}</Typography>
         <Typography sx={{ fontSize: '28px', fontWeight: item.active ? 600 : 500, color: item.dim ? '#c8d0dc' : (item.active ? '#1e293b' : '#8e94a0'), lineHeight: 1.45, letterSpacing: '-0.01em' }}>
          {item.aiTag ? (
           <>
            {"For now, let's stick with the current style. It'll keep us on schedule. "}
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#0859ddff', color: '#fff', fontSize: 15, fontWeight: 700, borderRadius: '24px', mx: '5px', transform: 'translateY(-2px)', cursor: 'pointer', transition: 'background 0.15s', '&:hover': { backgroundColor: '#0048bdff' }, px: 1, py: 0.5 }}>Analyze with AI</Box>
            {" We can always adjust later. I'll prepare a communication plan and timeline so everyone knows what's expected."}
           </>
          ) : item.text}
         </Typography>
        </Box>
        <Typography sx={{ fontSize: '11px', color: '#d1d9e0', mt: '24px', flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>{item.time}</Typography>
       </Box>
      ))}
     </Box>
    </Box>

    {/* Floating Cards with AnimatePresence for enter/exit only */}
    <AnimatePresence>
     {(hoveredSpeaker === 'Jenny Wilson' || hoveredSpeaker === 'Jenny & Kate' || pinnedJenny) && (
      <JennyStyleCard key="jenny-card" name="Jenny Wilson"
       image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80"
       isPinned={pinnedJenny} onUnpin={() => setPinnedJenny(false)}
       onDragStart={() => setPinnedJenny(true)} dragConstraints={containerRef}
       onMouseEnter={() => setHoveredSpeaker('Jenny Wilson')}
       onMouseLeave={() => setHoveredSpeaker(null)}
       initial={{ opacity: 0, scale: 0.85 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, scale: 0.85 }}
       cardStyle={{ bottom: 176, left: 26, zIndex: pinnedJenny ? 20 : 10 }}
      />
     )}
    </AnimatePresence>

    <AnimatePresence>
     {(hoveredSpeaker === 'Kate Walter' || hoveredSpeaker === 'Jenny & Kate' || pinnedKate) && (
      <JennyStyleCard key="kate-card" name="Kate Walter"
       image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80"
       isPinned={pinnedKate} onUnpin={() => setPinnedKate(false)}
       onDragStart={() => setPinnedKate(true)} dragConstraints={containerRef}
       onMouseEnter={() => setHoveredSpeaker('Kate Walter')}
       onMouseLeave={() => setHoveredSpeaker(null)}
       initial={{ opacity: 0, scale: 0.85 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, scale: 0.85 }}
       cardStyle={{ top: 85, right: 28, zIndex: pinnedKate ? 20 : 10 }}
      />
     )}
    </AnimatePresence>

    {/* Floating Vertical Actions */}
    <Box onMouseEnter={() => setHoveredSpeaker('Kate Walter')} onMouseLeave={() => setHoveredSpeaker(null)}
     sx={{ position: 'absolute', top: 284, right: 85, display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 10 }}>
     {[
      { icon: <PersonAddRounded sx={{ fontSize: 26 }} /> },
      { icon: <EmojiEmotionsRounded sx={{ fontSize: 26 }} /> },
      { icon: <MoreHorizRounded sx={{ fontSize: 26 }} /> },
     ].map((btn, idx) => (
      <Box key={idx} sx={{
       p: 1, borderRadius: '50%', backgroundColor: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
       color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
       transition: 'all 0.15s ease',
       '&:hover': { color: '#111827', backgroundColor: '#f1f5f9', transform: 'scale(1.08)', boxShadow: '0 4px 16px rgba(0,0,0,0.12)' },
      }}>{btn.icon}</Box>
     ))}
    </Box>

    <AnimatePresence>
     {(hoveredSpeaker === 'Nixtio' || pinnedNixtio) && (
      <JennyStyleCard key="nixtio-card" name="Nixtio" isNixtio
       isPinned={pinnedNixtio} onUnpin={() => setPinnedNixtio(false)}
       onDragStart={() => setPinnedNixtio(true)} dragConstraints={containerRef}
       onMouseEnter={() => setHoveredSpeaker('Nixtio')}
       onMouseLeave={() => setHoveredSpeaker(null)}
       initial={{ opacity: 0, scale: 0.85 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, scale: 0.85 }}
       cardStyle={{ bottom: 176, right: 28, zIndex: pinnedNixtio ? 20 : 10 }}
      />
     )}
    </AnimatePresence>

    <ExactAudioPlayer />
   </Box>
  </>
 );
};

export default ContentPanel;