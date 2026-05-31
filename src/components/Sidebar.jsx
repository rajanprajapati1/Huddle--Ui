'use client';

import React from 'react';
import { Box, Typography, Avatar, IconButton } from '@mui/material';

const HomeIconCustom = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V9.5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
  <path d="M9 21V12H15V21" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
 </svg>
);

const UserIconCustom = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 21V19C20 16.7909 18.2091 15 16 15H8C5.79086 15 4 16.7909 4 19V21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2.5" />
 </svg>
);

const LockIconCustom = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2.5" />
  <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
 </svg>
);

const GearIconCustom = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2.5" />
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2.5" />
 </svg>
);

const BellIconCustom = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18 8A6 6 0 0 0 6 8C6 12 3 14 3 14H21C21 14 18 12 18 8Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
 </svg>
);

const Sidebar = () => {
  return (
   <>
   <Box
     sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
      width: '60px'
     }}
    >

     {/* Navigation Column */}
     <Box
      sx={{
       display: 'flex',
       flexDirection: 'column',
       gap: '8px',
       alignItems: 'center',
       marginLeft: 2, // kept as requested
      }}
     >
      <Box
       sx={{
        width: '46px',
        height: '46px',
        borderRadius: 8,
        background:
         'linear-gradient(180deg, #4f8cff 0%, #3b82f6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        cursor: 'pointer',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow:
         '0 10px 30px rgba(59,130,246,0.28), inset 0 1px 0 rgba(255,255,255,0.18)',
        transition: 'all 0.2s ease',
        '&:hover': {
         boxShadow:
          '0 14px 34px rgba(59,130,246,0.35), inset 0 1px 0 rgba(255,255,255,0.22)',
        },
       }}
      >
       <HomeIconCustom />
      </Box>

      {[
       { icon: <UserIconCustom /> },
       { icon: <LockIconCustom /> },
       { icon: <GearIconCustom /> },
       { icon: <BellIconCustom />, badge: true },
      ].map((item, index) => (
       <Box
        key={index}
        sx={{
         width: '46px',
         height: '46px',
         borderRadius: 8,
         backgroundColor: '#ffffff',
         display: 'flex',
         alignItems: 'center',
         justifyContent: 'center',
         color: '#8e95a5',
         cursor: 'pointer',
         position: 'relative',
         border: '1px solid rgba(17,24,39,0.06)',
         boxShadow:
          '0 4px 14px rgba(15,23,42,0.06), inset 0 1px 0 rgba(255,255,255,0.8)',
         transition: 'all 0.2s ease',
         backdropFilter: 'blur(10px)',
         '&:hover': {
          color: '#111827',
          backgroundColor: '#fff',
          boxShadow:
           '0 10px 24px rgba(15,23,42,0.1), inset 0 1px 0 rgba(255,255,255,0.9)',
         },
        }}
       >
        {item.icon}

        {item.badge && (
         <Box
          sx={{
           position: 'absolute',
           top: '11px',
           right: '11px',
           width: '7px',
           height: '7px',
           borderRadius: '50%',
           backgroundColor: '#ef4444',
           boxShadow: '0 0 0 3px #fff',
          }}
         />
        )}
       </Box>
      ))}
     </Box>

     {/* Bottom Sidebar Brand Group */}
    </Box>
   </>
  )
}

export default Sidebar