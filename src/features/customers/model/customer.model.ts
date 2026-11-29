export interface Customer {
  id: number;
  name: string;
  email: string;
  role: 'CUSTOMER';
  active: boolean;
  createdAt: string;
}
export interface CustomerPage {
  data: Customer[];
  total: number;
  page: number;
  limit: number;
}
export interface CreateCustomerDto {
  name: string;
  email: string;
  password: string;
}
export interface UpdateCustomerDto {
  active: boolean;
}
