import React from 'react';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import { Link as RouterLink } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar: React.FC = () => (
  <Drawer
    variant="permanent"
    sx={{
      width: drawerWidth,
      flexShrink: 0,
      [`& .MuiDrawer-paper`]: {
        width: drawerWidth,
        boxSizing: 'border-box'
      }
    }}
  >
    <Box sx={{ overflow: 'auto' }}>
      <List>
        <ListItem  component={RouterLink} to="/">
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem  component={RouterLink} to="/about">
          <ListItemText primary="About" />
        </ListItem>
      </List>
    </Box>
  </Drawer>
);

export default Sidebar;
