// Mapa da Imagem · cria o acesso (e-mail e senha) de quem está na lista da equipe.
// Não envia e-mail: a própria pessoa escolhe a senha no painel.
import { createClient } from 'npm:@supabase/supabase-js@2.120.0';

// Chaves do próprio Supabase (já vêm no servidor; nada para configurar).
// Projetos novos usam SUPABASE_SECRET_KEYS (JSON); os antigos, SUPABASE_SERVICE_ROLE_KEY.
function chaveSecreta(): string {
  const bruto = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (bruto) {
    try {
      const o = JSON.parse(bruto) as Record<string, string>;
      const v = o.default ?? Object.values(o)[0];
      if (typeof v === 'string' && v) return v;
    } catch (_) { /* segue para a chave antiga */ }
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ erro: 'metodo' }, 405);
  try {
    const corpo = await req.json().catch(() => null);
    const email = String(corpo?.email ?? '').trim().toLowerCase();
    const senha = String(corpo?.senha ?? '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ erro: 'email' }, 400);
    if (senha.length < 8) return json({ erro: 'senha_curta' }, 400);

    const admin = createClient(Deno.env.get('SUPABASE_URL')!, chaveSecreta(), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: membro } = await admin.from('equipe').select('email').eq('email', email).maybeSingle();
    if (!membro) return json({ erro: 'nao_autorizado' }, 403);

    const { error } = await admin.auth.admin.createUser({ email, password: senha, email_confirm: true });
    if (error) {
      const existe = /already|registered|exists/i.test(error.message);
      return json({ erro: existe ? 'ja_existe' : 'falha', detalhe: existe ? '' : error.message.slice(0, 200) }, existe ? 409 : 500);
    }
    return json({ ok: true });
  } catch (e) {
    return json({ erro: 'falha', detalhe: String(e).slice(0, 200) }, 500);
  }
});
