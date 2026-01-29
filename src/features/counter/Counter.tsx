import React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { increment, decrement, reset } from './counterSlice';

const Counter: React.FC = () => {
  const value = useAppSelector(s => s.counter.value);
  const dispatch = useAppDispatch();
  return (
    <Stack spacing={2} alignItems="center">
      <Typography variant="h5">Counter: {value}</Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" onClick={() => dispatch(increment())}>+</Button>
        <Button variant="contained" color="secondary" onClick={() => dispatch(decrement())}>-</Button>
        <Button variant="outlined" onClick={() => dispatch(reset())}>Reset</Button>
      </Stack>
    </Stack>
  );
};

export default Counter;
