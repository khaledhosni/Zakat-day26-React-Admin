import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCustomerStore } from '../store/customer.store';
import { useNotice } from '../../../core/errors/error.store';
import { errorMessage } from '../../../core/errors/api-error';
import type { UpdateCustomerDto } from '../model/customer.model';

export function useCustomersViewModel() {
  const page = useCustomerStore(s => s.page);
  const limit = useCustomerStore(s => s.limit);
  const setPage = useCustomerStore(s => s.setPage);
  const setLimit = useCustomerStore(s => s.setLimit);
  const selectedCustomerId = useCustomerStore(s => s.selectedCustomerId);
  const selectCustomer = useCustomerStore(s => s.selectCustomer);
  const getCustomers = useCustomerStore(s => s.getCustomers);
  const query = useQuery({
    queryKey: ['customers', 'list', page, limit],
    queryFn: ({ signal }) => getCustomers(page, limit, signal),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
  const customers = query.data?.data ?? [];
  return {
    customers, total: query.data?.total ?? 0, page, limit, setPage, setLimit,
    selected: customers.find(c => c.id === selectedCustomerId), selectCustomer,
    loading: query.isPending, fetching: query.isFetching, placeholder: query.isPlaceholderData,
    error: query.isError ? errorMessage(query.error) : null, refresh: query.refetch,
  };
}

export function useCustomer(id: number) {
  const getCustomer = useCustomerStore(s => s.getCustomer);
  return useQuery({
    queryKey: ['customers', 'detail', id],
    queryFn: ({ signal }) => getCustomer(id, signal),
    enabled: Number.isSafeInteger(id) && id > 0,
  });
}

export function useCustomerMutations() {
  const client = useQueryClient();
  const createCustomer = useCustomerStore(s => s.createCustomer);
  const updateCustomer = useCustomerStore(s => s.updateCustomer);
  const deactivateCustomer = useCustomerStore(s => s.deactivateCustomer);
  const show = useNotice(s => s.show);
  const invalidate = async () => {
    await Promise.all([
      client.invalidateQueries({ queryKey: ['customers'] }),
      client.invalidateQueries({ queryKey: ['dashboard'] }),
    ]);
  };
  const create = useMutation({ mutationFn: createCustomer, onSuccess: async result => {
    await invalidate();
    show(result.sessionRevoked ? { severity: 'success', message: 'Customer created.' } : { severity: 'info', message: 'Customer created; registration session cleanup failed.' });
  }});
  const update = useMutation({ mutationFn: ({ id, dto }: { id: number; dto: UpdateCustomerDto }) => updateCustomer(id, dto), onSuccess: async () => {
    await invalidate(); show({ severity: 'success', message: 'Customer updated.' });
  }});
  const deactivate = useMutation({ mutationFn: deactivateCustomer, onSuccess: async () => {
    await invalidate(); show({ severity: 'success', message: 'Customer deactivated.' });
  }});
  return { create, update, deactivate };
}
