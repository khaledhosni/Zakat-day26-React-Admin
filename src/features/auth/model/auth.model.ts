export type Role = "ADMIN" | "CUSTOMER";
export interface User {
  id: number;
  email: string;
  name: string;
  role: Role;
}
export interface LoginDto {
  email: string;
  password: string;
}
export interface RegisterDto extends LoginDto {
  name: string;
}
export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
}
