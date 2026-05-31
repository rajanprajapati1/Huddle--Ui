'use client';

import React from 'react';
import { Box, Typography, Avatar, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import ContentPanel from './ContentPanel';


export default function PerfectMeetingDashboard() {
 return (
  <Box
   sx={{
    width: '100vw',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#f1f3f7',
   }}
  >
   {/* Main Container Card */}
   <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
    style={{
     width: '100%',
     height: '100%',
     display: 'flex',
     position: 'relative',
     overflow: 'hidden',
    }}
   >
    {/* Left Sidebar */}
    <Sidebar />

    {/* Content Panel Area */}
    <ContentPanel />
   </motion.div>
  </Box>
 );
}