'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Box, Typography, ButtonBase } from '@mui/material';

const formatTime = (totalSecs, showMs = false) => {
 if (totalSecs < 0) totalSecs = 0;
 const hrs = Math.floor(totalSecs / 3600);
 const mins = Math.floor((totalSecs % 3600) / 60);
 const secs = Math.floor(totalSecs % 60);
 const ms = Math.floor((totalSecs % 1) * 10);
 const pad = (n) => n.toString().padStart(2, '0');
 let s = hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
 return showMs ? `${s}.${ms}` : s;
};

export default function ExactAudioPlayer() {
 const [isPlaying, setIsPlaying] = useState(false);
 const [currentTimeSeconds, setCurrentTimeSeconds] = useState(294);
 const totalSeconds = 1147;

 // Viewport state — independently controlled, NOT auto-centered
 const [viewportStart, setViewportStart] = useState(0);
 const [zoomLevel, setZoomLevel] = useState(1.0);
 const visibleDuration = totalSeconds / zoomLevel;

 // Smooth zoom via lerping
 const targetZoomRef = useRef(1.0);
 const targetViewportStartRef = useRef(0);
 const animatingRef = useRef(false);

 // Green hover marker
 const [greenMarkerTime, setGreenMarkerTime] = useState('04:35');
 const [greenLineLeft, setGreenLineLeft] = useState(30.5);

 // Timeline drag
 const timelineRef = useRef(null);
 const isDraggingRef = useRef(false);

 // Active seek capsule percentage
 const activePercentage = Math.max(0, Math.min(100, ((currentTimeSeconds - viewportStart) / visibleDuration) * 100));

 // Start smooth animation loop
 const startAnimationLoop = useCallback(() => {
  if (animatingRef.current) return;
  animatingRef.current = true;

  const animate = () => {
   let needsUpdate = false;

   setZoomLevel(prev => {
    const target = targetZoomRef.current;
    const diff = target - prev;
    if (Math.abs(diff) < 0.0005) return target;
    needsUpdate = true;
    return prev + diff * 0.18;
   });

   setViewportStart(prev => {
    const target = targetViewportStartRef.current;
    const diff = target - prev;
    if (Math.abs(diff) < 0.05) return target;
    needsUpdate = true;
    return prev + diff * 0.18;
   });

   if (needsUpdate) {
    requestAnimationFrame(animate);
   } else {
    animatingRef.current = false;
   }
  };
  requestAnimationFrame(animate);
 }, []);

 // Scroll wheel zoom — centered on mouse position
 useEffect(() => {
  const el = timelineRef.current;
  if (!el) return;

  const handleWheel = (e) => {
   e.preventDefault();
   const rect = el.getBoundingClientRect();
   const mouseX = e.clientX - rect.left;
   const mousePct = mouseX / rect.width;

   // Time under mouse in current viewport
   const currentVisibleDur = totalSeconds / targetZoomRef.current;
   const mouseTime = targetViewportStartRef.current + mousePct * currentVisibleDur;

   // Compute new zoom (clamped to a minimum of 1.0 so timeline never shrinks/squeezes)
   const factor = e.deltaY < 0 ? 1.15 : 0.87;
   const newZoom = Math.max(1.0, Math.min(100, targetZoomRef.current * factor));
   const newVisibleDur = totalSeconds / newZoom;

   // Keep mouseTime at same screen position
   const newStart = Math.max(0, Math.min(totalSeconds - newVisibleDur, mouseTime - mousePct * newVisibleDur));

   targetZoomRef.current = newZoom;
   targetViewportStartRef.current = newStart;
   startAnimationLoop();
  };

  el.addEventListener('wheel', handleWheel, { passive: false });
  return () => el.removeEventListener('wheel', handleWheel);
 }, [startAnimationLoop, totalSeconds]);

 // Get time from mouse X position
 const getTimeFromMouse = useCallback((e) => {
  if (!timelineRef.current) return currentTimeSeconds;
  const rect = timelineRef.current.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, x / rect.width));
  return Math.max(0, Math.min(totalSeconds, viewportStart + pct * visibleDuration));
 }, [viewportStart, visibleDuration, currentTimeSeconds, totalSeconds]);

 // Mouse hover
 const handleMouseMove = useCallback((e) => {
  if (!timelineRef.current) return;
  const rect = timelineRef.current.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
  const hoverTime = Math.max(0, Math.min(totalSeconds, viewportStart + (pct / 100) * visibleDuration));
  setGreenMarkerTime(formatTime(hoverTime, visibleDuration < 30));
  setGreenLineLeft(pct);

  // If dragging, also seek
  if (isDraggingRef.current) {
   setCurrentTimeSeconds(hoverTime);
  }
 }, [viewportStart, visibleDuration, totalSeconds]);

 // Mouse down — start drag
 const handleMouseDown = useCallback((e) => {
  isDraggingRef.current = true;
  const time = getTimeFromMouse(e);
  setCurrentTimeSeconds(time);

  const onMouseMove = (e) => {
   if (!isDraggingRef.current || !timelineRef.current) return;
   const rect = timelineRef.current.getBoundingClientRect();
   const x = e.clientX - rect.left;
   const pct = Math.max(0, Math.min(1, x / rect.width));
   const t = Math.max(0, Math.min(totalSeconds, viewportStart + pct * visibleDuration));
   setCurrentTimeSeconds(t);
   // Also update green marker during drag
   setGreenLineLeft(Math.max(0, Math.min(100, pct * 100)));
   setGreenMarkerTime(formatTime(t, visibleDuration < 30));
  };

  const onMouseUp = () => {
   isDraggingRef.current = false;
   window.removeEventListener('mousemove', onMouseMove);
   window.removeEventListener('mouseup', onMouseUp);
  };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
 }, [getTimeFromMouse, viewportStart, visibleDuration, totalSeconds]);

 // Generate dynamic tick grid
 const tickCount = 25;
 const ticks = [];
 for (let i = 0; i < tickCount; i++) {
  const pct = (i / (tickCount - 1)) * 100;
  const tickTime = viewportStart + (i / (tickCount - 1)) * visibleDuration;
  const isMajor = i % 6 === 0;
  ticks.push({ percentage: pct, time: Math.min(totalSeconds, Math.max(0, tickTime)), isMajor });
 }

 return (
  <Box sx={{
   position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%)', width: '75%',
   backgroundColor: '#1a1d24', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 11,
  }}>
   <Box sx={{ width: '100%', height: 68, borderRadius: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: '14px', position: 'relative', userSelect: 'none' }}>

    {/* TIMELINE TRACK */}
    <Box ref={timelineRef} onMouseMove={handleMouseMove} onMouseDown={handleMouseDown}
     sx={{ flex: 1, height: '100%', display: 'flex', alignItems: 'center', position: 'relative', cursor: isDraggingRef.current ? 'grabbing' : 'pointer', mr: '16px', pl: '12px' }}>

     {/* GREEN MARKER BADGE */}
     <Box sx={{
      position: 'absolute', top: -24, left: `${greenLineLeft}%`, transform: 'translateX(-50%)',
      zIndex: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
      transition: 'left 0.04s linear',
     }}>
      <Box sx={{ backgroundColor: '#10b981', borderRadius: 12, px: '10px', py: '3px', boxShadow: '0px 4px 10px rgba(16,185,129,0.3)' }}>
       <Typography sx={{ color: '#fff', fontSize: 11, fontWeight: 700, lineHeight: 1 }}>
        {greenMarkerTime}
       </Typography>
      </Box>
     </Box>

     {/* VERTICAL GREEN LINE */}
     <Box sx={{
      position: 'absolute', top: 0, bottom: 0, left: `${greenLineLeft}%`, width: '1.5px',
      backgroundColor: '#10b981', zIndex: 25, pointerEvents: 'none', transition: 'left 0.04s linear',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
     }}>
      <Box sx={{ width: 6, height: 14, backgroundColor: '#10b981', borderRadius: 4 }} />
     </Box>

     {/* Background track bar */}
     <Box sx={{ position: 'absolute', left: 0, right: 0, height: 3, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 2, pointerEvents: 'none' }} />

     {/* DYNAMIC TICK GRID */}
     <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
      {ticks.map((tick, idx) => (
       <Box key={idx} sx={{
        position: 'absolute', left: `${tick.percentage}%`, bottom: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: 'translateX(-50%)', pointerEvents: 'none',
       }}>
        <Box sx={{ width: '1.5px', height: tick.isMajor ? 8 : 4, backgroundColor: tick.isMajor ? '#475569' : '#2d3748', borderRadius: 1, mb: '4px' }} />
        {tick.isMajor && (
         <Typography sx={{ color: '#475164', fontSize: 11, fontWeight: 600, fontFamily: 'monospace' }}>
          {formatTime(tick.time, visibleDuration < 30)}
         </Typography>
        )}
       </Box>
      ))}

      {/* ACTIVE SEEK CAPSULE */}
      <Box sx={{
       position: 'absolute', left: `${activePercentage}%`, transform: 'translate(-50%, 15px)',
       display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10, pointerEvents: 'none',
       transition: 'left 0.08s cubic-bezier(0.16,1,0.3,1)',
      }}>
       <Box sx={{ position: 'absolute', top: -12, width: 44, height: 4, backgroundColor: '#f59e0b', borderRadius: 2, zIndex: 10 }} />
       <Box sx={{
        backgroundColor: '#f1f3f6', borderRadius: 12, px: '14px', py: '8px',
        display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', height: 38,
       }}>
        <Box sx={{ display: 'flex', gap: '4px' }}>
         <Box sx={{ width: '1.5px', height: 8, backgroundColor: '#cbd5e1', borderRadius: 1 }} />
         <Box sx={{ width: '1.5px', height: 8, backgroundColor: '#cbd5e1', borderRadius: 1 }} />
        </Box>
        <Typography sx={{ color: '#0f172a', fontSize: 12, fontWeight: 700 }}>
         {formatTime(currentTimeSeconds, visibleDuration < 30)}
        </Typography>
        <Box sx={{ display: 'flex', gap: '4px' }}>
         <Box sx={{ width: '1.5px', height: 8, backgroundColor: '#cbd5e1', borderRadius: 1 }} />
         <Box sx={{ width: '1.5px', height: 8, backgroundColor: '#cbd5e1', borderRadius: 1 }} />
        </Box>
       </Box>
      </Box>
     </Box>
    </Box>

    {/* CONTROL BUTTONS */}
    <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
     <ButtonBase onClick={() => setCurrentTimeSeconds(Math.max(0, currentTimeSeconds - 10))}
      sx={{ width: 44, height: 44, backgroundColor: '#2b2e37', borderRadius: 2, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.15s ease', '&:hover': { backgroundColor: '#373a45' }, '&:active': { transform: 'scale(0.96)' } }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="M19 20L9 12l10-8v16zM5 19V5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" />
      </svg>
     </ButtonBase>
     <ButtonBase onClick={() => setIsPlaying(!isPlaying)}
      sx={{ width: 44, height: 44, backgroundColor: '#2b2e37', borderRadius: 2, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.15s ease', '&:hover': { backgroundColor: '#373a45' }, '&:active': { transform: 'scale(0.96)' } }}>
      {isPlaying ? (
       <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
      ) : (
       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="4" width="3.5" height="16" rx="1" fill="currentColor" />
        <rect x="14.5" y="4" width="3.5" height="16" rx="1" fill="currentColor" />
       </svg>
      )}
     </ButtonBase>
     <ButtonBase onClick={() => setCurrentTimeSeconds(Math.min(totalSeconds, currentTimeSeconds + 10))}
      sx={{ width: 44, height: 44, backgroundColor: '#2b2e37', borderRadius: 2, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.15s ease', '&:hover': { backgroundColor: '#373a45' }, '&:active': { transform: 'scale(0.96)' } }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="M5 4l10 8-10 8V4zM19 5v14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" />
      </svg>
     </ButtonBase>
    </Box>
   </Box>
  </Box>
 );
}