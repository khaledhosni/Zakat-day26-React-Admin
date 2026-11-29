import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Chip, CircularProgress, Divider, FormControlLabel, Paper, Stack, Switch, TextField, Typography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useCustomer, useCustomerMutations } from '../viewmodel/useCustomerViewModel';
import type { Customer } from '../model/customer.model';

function EditForm({ customer }: { customer: Customer }) {
  const [active, setActive] = useState(customer.active);
  const { update } = useCustomerMutations();
  const navigate = useNavigate();
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    update.mutate({ id: customer.id, dto: { active } }, { onSuccess: () => navigate('/customers') });
  }
  return <Box sx={{ maxWidth: 760 }}>
    <Button component={Link} to="/customers" startIcon={<ArrowBack />} sx={{ mb: 2 }}>Customers</Button>
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Stack direction="row" alignItems="center" gap={2} sx={{ p: 3, bgcolor: '#eef2ff' }}><Avatar sx={{ width: 52, height: 52, bgcolor: 'primary.main' }}>{customer.name.slice(0,1).toUpperCase()}</Avatar><Box sx={{ flex: 1 }}><Typography variant="h5" fontWeight={700}>{customer.name}</Typography><Typography color="text.secondary" variant="body2">Customer #{customer.id}</Typography></Box><Chip label={customer.active ? 'Active' : 'Inactive'} color={customer.active ? 'success' : 'default'} /></Stack>
      <Stack component="form" spacing={3} onSubmit={submit} sx={{ p: { xs: 2, sm: 4 } }}>
        <Typography fontWeight={700}>Account details</Typography>
        <TextField label="Full name" value={customer.name} slotProps={{ input: { readOnly: true } }} />
        <TextField label="Email address" value={customer.email} slotProps={{ input: { readOnly: true } }} />
        <Alert severity="info">The current API supports updating account status only.</Alert>
        <Paper variant="outlined" sx={{ p: 2 }}><FormControlLabel label={active ? 'Account active' : 'Account inactive'} control={<Switch checked={active} onChange={e => setActive(e.target.checked)} />} /><Typography variant="body2" color="text.secondary">Inactive customers cannot sign in. Their order history is retained.</Typography></Paper>
        <Divider /><Stack direction="row" justifyContent="flex-end" gap={1}><Button component={Link} to="/customers">Cancel</Button><Button type="submit" variant="contained" disabled={update.isPending || active === customer.active}>{update.isPending ? 'Saving…' : 'Save changes'}</Button></Stack>
      </Stack>
    </Paper>
  </Box>;
}
export function EditCustomerPage() {
  const id = Number(useParams().id);
  const query = useCustomer(id);
  if (!Number.isSafeInteger(id) || id <= 0) return <Alert severity="error">Invalid customer ID.</Alert>;
  if (query.isPending) return <CircularProgress />;
  if (query.isError) return <Alert severity="error" action={<Button onClick={() => void query.refetch()}>Retry</Button>}>Could not load customer.</Alert>;
  return <EditForm key={id} customer={query.data} />;
}
