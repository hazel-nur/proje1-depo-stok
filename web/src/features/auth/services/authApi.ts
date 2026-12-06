// Giriş / çıkış / oturum bilgisi: Next.js sunucusundaki köprü uçları (token tarayıcıya httpOnly cookie olarak yazılır)
export const authApi = {
  login: "/api/auth/login",
  logout: "/api/auth/logout",
  me: "/api/auth/me",
};
