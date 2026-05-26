'use client';

import React, { useState } from 'react';
import {
 Box,
 Typography,
 Avatar,
 IconButton,
 InputBase,
 Button,
 Badge,
 Tooltip,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// MUI Icons
import SearchIcon from '@mui/icons-material/Search';
import ShareIcon from '@mui/icons-material/Share';
import AddIcon from '@mui/icons-material/Add';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import MicIcon from '@mui/icons-material/Mic';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import SkipNextIcon from '@mui/icons-material/SkipNext';

// Animation variants
const containerVariants = {
 hidden: { opacity: 0, y: 30 },
 visible: {
  opacity: 1,
  y: 0,
  transition: { duration: 0.6, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.1 }
 }
};

const itemVariants = {
 hidden: { opacity: 0, y: 15 },
 visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function MeetingDashboard() {
 const [isPlaying, setIsPlaying] = useState(false);

 return (
  <Box
   sx={{
    minHeight: '100vh',
    width: '100%',
    background: 'linear-gradient(135deg, #a5b4fc 0%, #fcd34d 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: '"Inter", sans-serif',
    p: 2,
    overflow: 'hidden',
   }}
  >
   {/* Main Glassmorphic Wrapper */}
   <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    style={{
     width: '100%',
     maxWidth: '1200px',
     height: '85vh',
     minHeight: '740px',
     backgroundColor: 'rgba(255, 255, 255, 0.94)',
     borderRadius: '48px',
     boxShadow: '0px 40px 100px rgba(0, 0, 0, 0.15)',
     display: 'flex',
     overflow: 'hidden',
     position: 'relative',
    }}
   >
    {/* Left Sidebar */}
    <Box
     sx={{
      width: '80px',
      borderRight: '1px solid rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      py: 4,
      zIndex: 10,
     }}
    >
     {/* Top Logo */}
     <motion.div whileHover={{ scale: 1.05 }}>
      <Box
       sx={{
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
       }}
      >
       <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4L10 12L4 20" stroke="#111827" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 4L20 12L14 20" stroke="#111827" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
       </svg>
      </Box>
     </motion.div>

     {/* Navigation Items */}
     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {[
       { icon: <HomeIcon />, active: true },
       { icon: <PersonIcon /> },
       { icon: <LockIcon /> },
       { icon: <SettingsIcon /> },
       { icon: <NotificationsIcon />, badge: true },
      ].map((item, idx) => (
       <motion.div key={idx} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <IconButton
         sx={{
          width: '44px',
          height: '44px',
          borderRadius: '16px',
          backgroundColor: item.active ? '#3b82f6' : 'transparent',
          color: item.active ? '#fff' : '#6b7280',
          boxShadow: item.active ? '0 8px 16px rgba(59, 130, 246, 0.3)' : 'none',
          '&:hover': {
           backgroundColor: item.active ? '#2563eb' : 'rgba(0,0,0,0.04)',
           color: item.active ? '#fff' : '#111827',
          },
         }}
        >
         {item.badge ? (
          <Badge variant="dot" color="error" overlap="circular">
           {item.icon}
          </Badge>
         ) : (
          item.icon
         )}
        </IconButton>
       </motion.div>
      ))}
     </Box>

     {/* Bottom Sidebar Action & User Profile */}
     <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
      <IconButton sx={{ color: '#9ca3af' }}>
       <ExitToAppIcon />
      </IconButton>
      <Avatar
       src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces"
       sx={{ width: '40px', height: '40px', border: '2px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
      />
     </Box>
    </Box>

    {/* Content Section */}
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>

     {/* Header Row */}
     <Box
      sx={{
       display: 'flex',
       alignItems: 'center',
       justifyContent: 'space-between',
       px: 4,
       py: 3,
       borderBottom: '1px solid rgba(0,0,0,0.04)',
      }}
     >
      {/* Title & Badges */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
       <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', letterSpacing: '-0.02em' }}>
        Kick-Off Meeting
       </Typography>

       {/* Record Badge */}
       <Box
        sx={{
         display: 'flex',
         alignItems: 'center',
         gap: 1,
         backgroundColor: '#fff',
         border: '1px solid #e5e7eb',
         borderRadius: '20px',
         px: 2,
         py: 0.5,
        }}
       >
        <Typography variant="caption" sx={{ color: '#4b5563', fontWeight: 600 }}>
         Record
        </Typography>
        <Box
         component={motion.div}
         animate={{ scale: [1, 1.4, 1] }}
         transition={{ repeat: Infinity, duration: 1.5 }}
         sx={{ width: '6px', height: '6px', backgroundColor: '#ef4444', borderRadius: '50%' }}
        />
       </Box>

       {/* Brand Badge */}
       <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box
         sx={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          backgroundColor: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
         }}
        >
         <Typography variant="caption" sx={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}>
          N
         </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#9ca3af', fontWeight: 500 }}>
         Nixtio
        </Typography>
       </Box>
      </Box>

      {/* Header Right Actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
       {/* Search Field */}
       <Box
        sx={{
         display: 'flex',
         alignItems: 'center',
         backgroundColor: '#f3f4f6',
         borderRadius: '24px',
         px: 2,
         py: 0.75,
         width: '180px',
        }}
       >
        <SearchIcon sx={{ color: '#9ca3af', fontSize: '18px', mr: 1 }} />
        <InputBase
         placeholder="Search for..."
         sx={{ fontSize: '13px', width: '100%', color: '#111827' }}
        />
       </Box>

       {/* Share Circular Button */}
       <IconButton
        sx={{
         backgroundColor: '#3b82f6',
         color: '#fff',
         '&:hover': { backgroundColor: '#2563eb' },
        }}
       >
        <ShareIcon sx={{ fontSize: '18px' }} />
       </IconButton>

       {/* Add to Tasks pill button */}
       <Button
        variant="contained"
        startIcon={<AddIcon />}
        sx={{
         backgroundColor: '#111827',
         color: '#fff',
         borderRadius: '24px',
         px: 3,
         py: 1,
         textTransform: 'none',
         fontWeight: 600,
         fontSize: '13px',
         '&:hover': { backgroundColor: '#1f2937' },
        }}
       >
        Add to Tasks
       </Button>
      </Box>
     </Box>

     {/* Transcript Feed / Chat Area */}
     <Box
      sx={{
       flex: 1,
       overflowY: 'auto',
       px: 12, // Indented for specific layout mapping
       py: 4,
       pb: '140px', // Extra padding to allow space for floating timeline
       display: 'flex',
       flexDirection: 'column',
       gap: 4,
      }}
     >
      {/* Conversation Blocks */}
      {[
       {
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces",
        name: "Jenny Wilson",
        time: "00:04:11",
        text: "Wait — are we sticking to the current brand guide or making changes?",
        highlight: false,
        assistant: false,
       },
       {
        avatar: "black",
        name: "Nixtio",
        time: "00:04:35",
        text: "For now, let's stick with the current style. It'll keep us on schedule. We can always adjust later. I'll prepare a communication plan and timeline so everyone knows what's expected.",
        highlight: true,
        assistant: true,
        badge: "Analyze with AI",
       },
       {
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces",
        name: "Jenny Wilson",
        time: "00:05:17",
        text: "Okay, I'll send a prototype by Wednesday then.",
        boldWord: "Wednesday",
        highlight: false,
        assistant: false,
       },
       {
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
        name: "Marcus Green",
        time: "00:05:49",
        text: "Great. Once I see the design, I'll double-check it against the brand guide and share comments.",
        boldWord: "double-check it against the brand guide and share comments.",
        highlight: false,
        assistant: false,
       },
       {
        avatar: "black",
        name: "Nixtio",
        time: "00:06:29",
        text: "Perfect, then action items are clear: I'll finalize the layout. Olivia will handle the...",
        highlight: false,
        assistant: true,
       }
      ].map((msg, idx) => (
       <motion.div key={idx} variants={itemVariants} style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
        {msg.avatar === "black" ? (
         <Box
          sx={{
           width: '36px',
           height: '36px',
           borderRadius: '50%',
           backgroundColor: '#111827',
           display: 'flex',
           alignItems: 'center',
           justifyContent: 'center',
           mt: 0.5,
          }}
         >
          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 'bold' }}>N</Typography>
         </Box>
        ) : (
         <Avatar src={msg.avatar} sx={{ width: '36px', height: '36px', mt: 0.5 }} />
        )}

        <Box sx={{ flex: 1 }}>
         <Typography
          variant="body1"
          sx={{
           fontSize: '18px',
           lineHeight: 1.5,
           fontWeight: msg.highlight ? 600 : 400,
           color: msg.highlight ? '#111827' : '#6b7280',
          }}
         >
          {msg.boldWord ? (
           <>
            {msg.text.split(msg.boldWord)[0]}
            <span style={{ fontWeight: 700, color: '#111827' }}>{msg.boldWord}</span>
            {msg.text.split(msg.boldWord)[1]}
           </>
          ) : msg.badge ? (
           <>
            For now, let's stick with the current style. It'll keep us on schedule.{" "}
            <Box
             component="span"
             sx={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#60a5fa',
              color: '#fff',
              fontSize: '11px',
              fontWeight: 600,
              borderRadius: '12px',
              px: 1.5,
              py: 0.25,
              mx: 0.5,
              transform: 'translateY(-1px)',
              cursor: 'pointer',
             }}
            >
             {msg.badge}
            </Box>{" "}
            We can always adjust later. I'll prepare a communication plan and timeline so everyone knows what's expected.
           </>
          ) : (
           msg.text
          )}
         </Typography>
        </Box>

        <Typography variant="caption" sx={{ color: '#9ca3af', ml: 4, mt: 0.8, fontFamily: 'monospace' }}>
         {msg.time}
        </Typography>
       </motion.div>
      ))}
     </Box>

     {/* FLOATING ARTIFACTS / ATTACHMENTS */}

     {/* Jenny Wilson - Video Stream Floating bottom-left container panel */}
     <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      style={{
       position: 'absolute',
       bottom: '120px',
       left: '40px',
       width: '120px',
       height: '140px',
       borderRadius: '24px',
       overflow: 'hidden',
       boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
       border: '4px solid #fff',
       zIndex: 5,
      }}
     >
      <Box
       component="img"
       src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=300&fit=crop"
       sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Audio Indicator */}
      <Box
       sx={{
        position: 'absolute',
        bottom: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        borderRadius: '12px',
        px: 1,
        py: 0.25,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
       }}
      >
       <MicIcon sx={{ color: '#fff', fontSize: '10px' }} />
       <Typography sx={{ color: '#fff', fontSize: '9px', fontWeight: 600, whiteSpace: 'nowrap' }}>
        Jenny
       </Typography>
      </Box>
     </motion.div>

     {/* Kate Walter - Video Stream Floating top-right */}
     <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 }}
      style={{
       position: 'absolute',
       top: '120px',
       right: '40px',
       width: '120px',
       height: '140px',
       borderRadius: '24px',
       overflow: 'hidden',
       boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
       border: '4px solid #fff',
       zIndex: 5,
      }}
     >
      <Box
       component="img"
       src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=300&fit=crop"
       sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Audio Indicator */}
      <Box
       sx={{
        position: 'absolute',
        bottom: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        borderRadius: '12px',
        px: 1,
        py: 0.25,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
       }}
      >
       <MicIcon sx={{ color: '#fff', fontSize: '10px' }} />
       <Typography sx={{ color: '#fff', fontSize: '9px', fontWeight: 600, whiteSpace: 'nowrap' }}>
        Kate Walter
       </Typography>
      </Box>
     </motion.div>

     {/* Vertical Floating Context Panel Actions (below Kate Walter) */}
     <Box
      sx={{
       position: 'absolute',
       right: '80px',
       top: '280px',
       display: 'flex',
       flexDirection: 'column',
       gap: 1.5,
       zIndex: 5,
      }}
     >
      {[
       { icon: <PersonAddAlt1Icon sx={{ fontSize: '16px' }} /> },
       { icon: <SentimentSatisfiedAltIcon sx={{ fontSize: '16px' }} /> },
       { icon: <MoreHorizIcon sx={{ fontSize: '16px' }} /> },
      ].map((act, i) => (
       <IconButton
        key={i}
        sx={{
         backgroundColor: '#fff',
         color: '#4b5563',
         boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
         width: '36px',
         height: '36px',
         '&:hover': { backgroundColor: '#f9fafb' },
        }}
       >
        {act.icon}
       </IconButton>
      ))}
     </Box>

     {/* Nixtio Sound Wave Visual / Badge Floating Box bottom-right */}
     <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      style={{
       position: 'absolute',
       bottom: '120px',
       right: '40px',
       width: '120px',
       height: '140px',
       borderRadius: '24px',
       background: 'linear-gradient(135deg, #bfdbfe 0%, #e0e7ff 100%)',
       border: '4px solid #fff',
       boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
       display: 'flex',
       flexDirection: 'column',
       alignItems: 'center',
       justifyContent: 'center',
       gap: '12px',
       zIndex: 5,
      }}
     >
      {/* Pulsing Nixtio Logo Circle */}
      <Box
       component={motion.div}
       animate={{ scale: [1, 1.08, 1] }}
       transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
       sx={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        backgroundColor: '#111827',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
       }}
      >
       <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>N</Typography>
      </Box>
      {/* Speaker Indicator */}
      <Box
       sx={{
        backgroundColor: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(4px)',
        borderRadius: '12px',
        px: 1,
        py: 0.25,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
       }}
      >
       <MicIcon sx={{ color: '#111827', fontSize: '10px' }} />
       <Typography sx={{ color: '#111827', fontSize: '9px', fontWeight: 600 }}>
        Nixtio
       </Typography>
      </Box>
     </motion.div>

     {/* Bottom Custom Media/Timeline Player (The floating black timeline widget) */}
     <Box
      sx={{
       position: 'absolute',
       bottom: '24px',
       left: '50%',
       transform: 'translateX(-50%)',
       width: '92%',
       backgroundColor: '#1e222a',
       borderRadius: '24px',
       px: 3,
       py: 1.5,
       display: 'flex',
       alignItems: 'center',
       justifyContent: 'space-between',
       boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
       zIndex: 12,
      }}
     >
      {/* Timeline Segment */}
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2, overflow: 'hidden' }}>
       <Typography variant="caption" sx={{ color: '#9ca3af', fontFamily: 'monospace' }}>00:00</Typography>

       {/* Visual Waveform / Timeticks segment */}
       <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', position: 'relative', height: '36px' }}>
        {[...Array(60)].map((_, i) => {
         let barHeight = i % 5 === 0 ? '16px' : '8px';
         let barColor = 'rgba(255,255,255,0.15)';

         // Active/passed section coloring styling
         if (i > 10 && i < 30) {
          barColor = '#3b82f6';
         } else if (i >= 30 && i < 40) {
          barColor = '#f59e0b';
         }

         return (
          <Box
           key={i}
           sx={{
            width: '2px',
            height: barHeight,
            backgroundColor: barColor,
            borderRadius: '1px',
           }}
          />
         );
        })}

        {/* Subtext marker - e.g. "01:35" */}
        <Typography variant="caption" sx={{ position: 'absolute', left: '18%', top: '22px', color: '#6b7280', fontSize: '10px' }}>
         01:35
        </Typography>

        {/* Main active green marker indicator ("04:35") */}
        <Box
         sx={{
          position: 'absolute',
          left: '32%',
          top: '-16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
         }}
        >
         <Box sx={{ backgroundColor: '#10b981', px: 1, py: 0.1, borderRadius: '6px' }}>
          <Typography sx={{ color: '#fff', fontSize: '9px', fontWeight: 700 }}>04:35</Typography>
         </Box>
         <Box sx={{ width: '2px', height: '24px', backgroundColor: '#10b981' }} />
        </Box>

        {/* Active current play pill selection container overlay ("04:54") */}
        <Box
         sx={{
          position: 'absolute',
          left: '31%',
          width: '15%',
          height: '32px',
          border: '1.5px solid #fff',
          backgroundColor: 'rgba(255,255,255,0.06)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
         }}
        >
         <Typography sx={{ color: '#fff', fontSize: '10px', fontWeight: 600 }}>04:54</Typography>
        </Box>

        <Typography variant="caption" sx={{ position: 'absolute', left: '60%', top: '22px', color: '#6b7280', fontSize: '10px' }}>
         08:32
        </Typography>
        <Typography variant="caption" sx={{ position: 'absolute', left: '80%', top: '22px', color: '#6b7280', fontSize: '10px' }}>
         14:11
        </Typography>
       </Box>

       <Typography variant="caption" sx={{ color: '#9ca3af', fontFamily: 'monospace' }}>19:07</Typography>
      </Box>

      {/* Play controls group */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 4 }}>
       <IconButton sx={{ color: '#9ca3af' }}>
        <VolumeUpIcon sx={{ fontSize: '18px' }} />
       </IconButton>

       <IconButton
        onClick={() => setIsPlaying(!isPlaying)}
        sx={{
         backgroundColor: '#fff',
         color: '#111827',
         width: '36px',
         height: '36px',
         '&:hover': { backgroundColor: '#f3f4f6' },
        }}
       >
        {isPlaying ? <PauseIcon sx={{ fontSize: '18px' }} /> : <PlayArrowIcon sx={{ fontSize: '18px' }} />}
       </IconButton>

       <IconButton sx={{ color: '#9ca3af' }}>
        <SkipNextIcon sx={{ fontSize: '18px' }} />
       </IconButton>
      </Box>
     </Box>

    </Box>
   </motion.div>
  </Box>
 );
}