import { api, publicApi } from "../../../core/api/axios.client";
import type {
  LoginDto,
  RegisterDto,
  TokenPair,
  User,
} from "../model/auth.model";
export const authRepository = {
  login: async (dto: LoginDto) =>
    (await publicApi.post<TokenPair>("/auth/login", dto)).data,

  register: async (dto: RegisterDto) =>
    (await publicApi.post<TokenPair>("/auth/register", dto)).data,
  me: async () => (await api.get<User>("/auth/me")).data,
  logout: async (refreshToken: string) => {
    await publicApi.post("/auth/logout", { refreshToken });
  },
};
