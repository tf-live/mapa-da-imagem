// Mapa da Imagem · sinal de vida diário para o banco gratuito do Supabase não pausar.
const URL_SB = '__SUPABASE_URL__';
const CHAVE = '__SUPABASE_KEY__';
export default async () => {
  const h = { apikey: CHAVE, 'Content-Type': 'application/json' };
  if (/^eyJ/.test(CHAVE)) h.Authorization = 'Bearer ' + CHAVE;
  try {
    const r = await fetch(URL_SB.replace(/\/$/, '') + '/rest/v1/rpc/ping', { method: 'POST', headers: h, body: '{}' });
    return new Response('ok ' + r.status);
  } catch (e) {
    return new Response('falha', { status: 500 });
  }
};
export const config = { schedule: '17 9 * * *' }; // todo dia, 06h17 em Brasília
