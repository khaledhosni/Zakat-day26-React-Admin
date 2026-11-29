import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Divider, IconButton, InputAdornment, Paper, Stack, TextField, Typography } from '@mui/material';
import { ArrowBack, PersonAddOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import { useCustomerMutations } from '../viewmodel/useCustomerViewModel';

export function AddCustomerPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const { create } = useCustomerMutations();
  const navigate = useNavigate();
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    create.mutate({ name, email, password }, { onSuccess: () => navigate('/customers') });
  }
  return <Box sx={{ maxWidth: 760 }}>
    <Button component={Link} to="/customers" startIcon={<ArrowBack />} sx={{ mb: 2 }}>Customers</Button>
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Stack direction="row" gap={2} alignItems="center" sx={{ p: 3, bgcolor: '#eef2ff' }}><Avatar sx={{ bgcolor: 'primary.main' }}><PersonAddOutlined /></Avatar><Box><Typography variant="h5" fontWeight={700}>Add customer</Typography><Typography color="text.secondary" variant="body2">Create a customer account for your storefront.</Typography></Box></Stack>
      <Stack component="form" spacing={3} onSubmit={submit} sx={{ p: { xs: 2, sm: 4 } }}>
        <Typography fontWeight={700}>Account information</Typography>
        <TextField label="Full name" required value={name} onChange={e => setName(e.target.value)} autoComplete="name" slotProps={{ htmlInput: { minLength: 2, maxLength: 100 } }} />
        <TextField label="Email address" required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" slotProps={{ htmlInput: { maxLength: 254 } }} />
        <TextField label="Password" required type={visible ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} helperText="Use 8–128 characters." slotProps={{ htmlInput: { minLength: 8, maxLength: 128 }, input: { endAdornment: <InputAdornment position="end"><IconButton aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(v => !v)} edge="end">{visible ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> } }} />
        <Alert severity="info">The account will have the CUSTOMER role. Your administrator session stays unchanged.</Alert>
        <Divider /><Stack direction="row" justifyContent="flex-end" gap={1}><Button component={Link} to="/customers">Cancel</Button><Button type="submit" variant="contained" disabled={create.isPending}>{create.isPending ? 'Creating…' : 'Create customer'}</Button></Stack>
      </Stack>
    </Paper>
  </Box>;
}
