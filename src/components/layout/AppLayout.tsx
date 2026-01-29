import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

const AppLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Box display="flex">
    <Sidebar />
    <Box component="main" sx={{ flexGrow: 1 }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {children}
      </Container>
    </Box>
  </Box>
);

export default AppLayout;
