import { api, publicApi } from '../../../core/api/axios.client';
import type { TokenPair } from '../../auth/model/auth.model';
import type { Customer, CustomerPage, CreateCustomerDto, UpdateCustomerDto } from '../model/customer.model';

export const customerRepository = {
  async list(page: number, limit: number, signal?: AbortSignal) {
    const { data } = await api.get<CustomerPage>('/customers', { params: { page, limit }, signal });
    return data;
  },
  async find(id: number, signal?: AbortSignal) {
    const { data } = await api.get<Customer>(`/customers/${id}`, { signal });
    return data;
  },
  async create(dto: CreateCustomerDto) {
    const { data } = await publicApi.post<TokenPair>('/auth/register', dto);
    return data;
  },
  async revokeRegistrationSession(refreshToken: string) {
    await publicApi.post('/auth/logout', { refreshToken });
  },
  async update(id: number, dto: UpdateCustomerDto) {
    const { data } = await api.patch<Customer>(`/customers/${id}`, dto);
    return data;
  },
};
