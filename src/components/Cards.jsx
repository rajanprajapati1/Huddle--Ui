'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

export const MicIcon = () => (
 <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 2C9.79 2 8 3.79 8 6V12C8 14.21 9.79 16 12 16C14.21 16 16 14.21 16 12V6C16 3.79 14.21 2 12 2Z" fill="#111827" />
  <path d="M19 10C19 13.87 15.87 17 12 17C8.13 17 5 13.87 5 10" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
  <path d="M12 17V22" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
 </svg>
);

const UnpinIcon = () => (
 <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
);

const PinIcon = () => (
 <svg width="9" height="9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11V22H13V16H18V14L16 12Z" fill="currentColor" />
 </svg>
);

export default function JennyStyleCard({
 name,
 image,
 isNixtio = false,
 isPinned = false,
 onUnpin,
 onDragStart,
 dragConstraints,
 cardStyle = {},
 ...motionProps
}) {
 const [isDragging, setIsDragging] = React.useState(false);

 return (
  <motion.div
   drag
   dragConstraints={dragConstraints}
   dragElastic={0.06}
   dragMomentum={false}
   onDragStart={() => {
    setIsDragging(true);
    onDragStart?.();
   }}
   onDragEnd={() => setIsDragging(false)}
   whileHover={isDragging ? undefined : { scale: 1.03 }}
   whileDrag={{
    scale: 1.06,
    cursor: 'grabbing',
   }}
   transition={{ type: 'spring', stiffness: 500, damping: 30 }}
   {...motionProps}
   style={{
    position: 'absolute',
    width: isNixtio ? 130 : 148,
    height: isNixtio ? 108 : 180,
    borderRadius: 22,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 10,
    cursor: 'grab',
    boxShadow: isNixtio
     ? '0 8px 32px rgba(99,130,255,0.1), 0 2px 8px rgba(0,0,0,0.06)'
     : '0 8px 32px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)',
    ...cardStyle,
   }}
  >
   {isNixtio ? (
    <Box sx={{
     width: '100%', height: '100%',
     background: 'linear-gradient(145deg, rgba(219,234,254,0.72) 0%, rgba(224,231,255,0.72) 100%)',
     backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
     display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
     <Box sx={{
      width: 46, height: 46, borderRadius: '50%', backgroundColor: '#111827',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 800, fontSize: 18,
      boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
     }}>N</Box>
    </Box>
   ) : (
    <Box component="img" src={image} alt={`${name} Video Feed`}
     sx={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
   )}

   {isPinned && (
    <Box sx={{
     position: 'absolute', top: 10, left: 10, display: 'flex', alignItems: 'center', gap: '4px',
     backgroundColor: 'rgba(59,130,246,0.95)', color: '#fff', borderRadius: 12,
     px: '8px', py: '3px', boxShadow: '0 4px 10px rgba(59,130,246,0.3)', zIndex: 20,
    }}>
     <PinIcon />
     <Typography sx={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Pinned</Typography>
    </Box>
   )}

   {isPinned && onUnpin && (
    <motion.div
     onClick={(e) => { e.stopPropagation(); onUnpin(); }}
     whileHover={{ scale: 1.15, backgroundColor: '#ef4444', color: '#ffffff' }}
     whileTap={{ scale: 0.9 }}
     style={{
      position: 'absolute', top: 10, right: 10, width: 20, height: 20,
      borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.9)', color: '#1e293b',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', zIndex: 20,
     }}
    ><UnpinIcon /></motion.div>
   )}

   <Box sx={{
    position: 'absolute', bottom: 10, left: 10, display: 'flex', alignItems: 'center', gap: '5px',
    zIndex: 15, pointerEvents: 'none',
   }}>
    <Box sx={{
     borderRadius: '50%', backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
     boxShadow: '0 2px 8px rgba(0,0,0,0.1)', width: 20, height: 20,
    }}><MicIcon /></Box>
    <Typography sx={{
     color: isNixtio ? '#111827' : '#fff', fontSize: 10, fontWeight: 600,
     letterSpacing: '0.01em', textShadow: isNixtio ? 'none' : '0px 1px 3px rgba(0,0,0,0.5)',
    }}>{name}</Typography>
   </Box>
  </motion.div>
 );
}

export function ExactJennyWilsonCard() {
 return (
  <JennyStyleCard name="Kate Walter"
   image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80"
   cardStyle={{ top: 72, right: 28 }} />
 );
}