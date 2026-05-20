import axios from 'axios';

// Instância do Axios pré-configurada
// Ela puxa a URL base das variáveis de ambiente (protegendo a URL real)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api', // fallback
  timeout: 10000, // Timeout de 10s para não travar a tela infinitamente
  headers: {
    'Content-Type': 'application/json',
    // 'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}` // Descomentar quando houver Auth
  }
});

// Interceptor para tratar erros globalmente (ex: token expirado, erro 500 do GMUS)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Aqui podemos implementar lógicas globais, como deslogar o usuário ou gerar logs
    console.error('API Error:', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
