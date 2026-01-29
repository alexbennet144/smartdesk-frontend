import React from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => (
  <Box mb={2}>
    <Typography variant="h4" component="h1">{title}</Typography>
    {subtitle && <Typography color="textSecondary">{subtitle}</Typography>}
  </Box>
);

export default PageHeader;
