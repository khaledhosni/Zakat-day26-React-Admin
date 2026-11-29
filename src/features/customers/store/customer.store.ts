import { create } from 'zustand';
import { customerRepository } from '../repository/customer.repository';
import type { Customer, CustomerPage, CreateCustomerDto, UpdateCustomerDto } from '../model/customer.model';
import { useAuthStore } from '../../auth/model/auth.store';

interface CustomerStore {
  page: number;
  limit: number;
  selectedCustomerId: number | null;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  selectCustomer: (id: number | null) => void;
  reset: () => void;
  getCustomers: (page: number, limit: number, signal?: AbortSignal) => Promise<CustomerPage>;
  getCustomer: (id: number, signal?: AbortSignal) => Promise<Customer>;
  createCustomer: (dto: CreateCustomerDto) => Promise<{ sessionRevoked: boolean }>;
  updateCustomer: (id: number, dto: UpdateCustomerDto) => Promise<Customer>;
  deactivateCustomer: (id: number) => Promise<Customer>;
}

export const useCustomerStore = create<CustomerStore>((set) => ({
  page: 1,
  limit: 20,
  selectedCustomerId: null,
  setPage: (page) => set({ page }),
  setLimit: (limit) => set({ limit, page: 1 }),
  selectCustomer: (id) => set({ selectedCustomerId: id }),
  reset: () => set({ page: 1, limit: 20, selectedCustomerId: null }),
  getCustomers: (page, limit, signal) => customerRepository.list(page, limit, signal),
  getCustomer: (id, signal) => customerRepository.find(id, signal),
  async createCustomer(dto) {
    const name = dto.name.trim();
    const email = dto.email.trim().toLowerCase();
    if (name.length < 2 || name.length > 100) throw new Error('Name must contain 2–100 characters.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error('Enter a valid email address.');
    if (dto.password.length < 8 || dto.password.length > 128) throw new Error('Password must contain 8–128 characters.');
    const tokens = await customerRepository.create({ name, email, password: dto.password });
    // Never replace the administrator session with the new customer tokens.
    try {
      await customerRepository.revokeRegistrationSession(tokens.refreshToken);
      return { sessionRevoked: true };
    } catch {
      return { sessionRevoked: false };
    }
  },
  updateCustomer: (id, dto) => customerRepository.update(id, dto),
  deactivateCustomer: (id) => customerRepository.update(id, { active: false }),
}));

// Do not carry UI selection across different login sessions.
useAuthStore.subscribe((state, previous) => {
  if (state.generation !== previous.generation) useCustomerStore.getState().reset();
});
