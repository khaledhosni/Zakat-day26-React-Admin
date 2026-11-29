import { Link } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, LinearProgress, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Tooltip, Typography } from '@mui/material';
import { PersonAddOutlined, Refresh, EditOutlined, PersonOffOutlined, PeopleOutline } from '@mui/icons-material';
import { useCustomersViewModel, useCustomerMutations } from '../viewmodel/useCustomerViewModel';

export function CustomersPage() {
  const vm = useCustomersViewModel();
  const { deactivate } = useCustomerMutations();
  return <section className="space-y-5">
    <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2} alignItems={{ sm: 'center' }}>
      <Box><Typography variant="overline" color="primary">Customer workspace</Typography><Typography variant="h4" fontWeight={750}>Customers</Typography><Typography color="text.secondary">Manage accounts and access to your store.</Typography></Box>
      <Stack direction="row" gap={1}><Button variant="outlined" startIcon={<Refresh />} disabled={vm.fetching} onClick={() => void vm.refresh()}>Refresh</Button><Button component={Link} to="/customers/add" variant="contained" startIcon={<PersonAddOutlined />}>Add customer</Button></Stack>
    </Stack>
    <Paper variant="outlined" sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, background: 'linear-gradient(115deg,#fff,#eef2ff)' }}>
      <Avatar variant="rounded" sx={{ bgcolor: 'primary.main', width: 52, height: 52 }}><PeopleOutline /></Avatar><Box><Typography color="text.secondary" variant="body2">Total customers</Typography><Typography variant="h4" fontWeight={700}>{vm.loading || vm.error ? '—' : vm.total.toLocaleString()}</Typography></Box>
    </Paper>
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Box sx={{ p: 2.5 }}><Typography variant="h6" fontWeight={700}>Customer directory</Typography><Typography variant="body2" color="text.secondary">Page {vm.page} · {vm.limit} records per page</Typography></Box>
      {vm.fetching && <LinearProgress />}
      {vm.error && <Alert severity="error" action={<Button onClick={() => void vm.refresh()}>Retry</Button>}>{vm.error}</Alert>}
      <TableContainer><Table sx={{ minWidth: 740 }}><TableHead sx={{ bgcolor: '#f8fafc' }}><TableRow>{['Customer','ID','Status','Registered','Actions'].map(label => <TableCell key={label} sx={{ fontWeight: 700, color: 'text.secondary' }}>{label}</TableCell>)}</TableRow></TableHead>
        <TableBody>{vm.customers.map(c => <TableRow key={c.id} hover>
          <TableCell><Stack direction="row" gap={1.5} alignItems="center"><Avatar sx={{ bgcolor: '#e0e7ff', color: '#4338ca', fontWeight: 700 }}>{c.name.slice(0, 1).toUpperCase()}</Avatar><Box><Typography fontWeight={600}>{c.name}</Typography><Typography variant="body2" color="text.secondary">{c.email}</Typography></Box></Stack></TableCell>
          <TableCell>#{c.id}</TableCell><TableCell><Chip size="small" label={c.active ? 'Active' : 'Inactive'} color={c.active ? 'success' : 'default'} variant="outlined" /></TableCell><TableCell>{new Date(c.createdAt).toLocaleDateString()}</TableCell>
          <TableCell><Tooltip title="Edit customer"><IconButton aria-label={`Edit ${c.name}`} component={Link} to={`/customers/${c.id}/edit`} color="primary" disabled={vm.placeholder}><EditOutlined /></IconButton></Tooltip><Tooltip title="Deactivate customer"><span><IconButton aria-label={`Deactivate ${c.name}`} color="error" disabled={!c.active || deactivate.isPending || vm.placeholder} onClick={() => { deactivate.reset(); vm.selectCustomer(c.id); }}><PersonOffOutlined /></IconButton></span></Tooltip></TableCell>
        </TableRow>)}
        {!vm.loading && !vm.error && !vm.customers.length && <TableRow><TableCell colSpan={5} align="center" sx={{ py: 6 }}>No customers found.</TableCell></TableRow>}
        {vm.loading && <TableRow><TableCell colSpan={5} align="center" sx={{ py: 6 }}>Loading customers…</TableCell></TableRow>}
        </TableBody></Table></TableContainer>
      <TablePagination component="div" count={vm.loading || vm.error ? -1 : vm.total} page={vm.page - 1} rowsPerPage={vm.limit} rowsPerPageOptions={[10,20,50]} onPageChange={(_, page) => vm.setPage(page + 1)} onRowsPerPageChange={e => vm.setLimit(Number(e.target.value))} />
    </Paper>
    <Dialog open={!!vm.selected} onClose={() => { if (!deactivate.isPending) vm.selectCustomer(null); }} fullWidth maxWidth="xs">
      <DialogTitle>Deactivate customer?</DialogTitle><DialogContent><Typography>{vm.selected?.name} will be unable to sign in. Existing order history is preserved.</Typography>{deactivate.isError && <Alert severity="error" sx={{ mt: 2 }}>Deactivation failed. Please try again.</Alert>}</DialogContent><DialogActions><Button disabled={deactivate.isPending} onClick={() => vm.selectCustomer(null)}>Cancel</Button><Button variant="contained" color="error" disabled={deactivate.isPending} onClick={() => { if (vm.selected) deactivate.mutate(vm.selected.id, { onSuccess: () => vm.selectCustomer(null) }); }}>{deactivate.isPending ? 'Deactivating…' : 'Deactivate'}</Button></DialogActions>
    </Dialog>
  </section>;
}
