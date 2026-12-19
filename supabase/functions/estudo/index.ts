// Mapa da Imagem · estudo dos casos com IA (Claude, pela API da Anthropic).
// A chave fica guardada no Supabase como segredo ANTHROPIC_API_KEY: nunca no site.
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
  'Access-Control-Expose-Headers': 'x-modelo',
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ erro: 'metodo' }, 405);
  try {
    const auth = req.headers.get('Authorization') ?? '';
    if (!auth.startsWith('Bearer ')) return json({ erro: 'sem_acesso' }, 401);
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, chaveSecreta(), {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: quem, error } = await admin.auth.getUser(auth.slice(7));
    const email = (quem?.user?.email ?? '').toLowerCase();
    if (error || !email) return json({ erro: 'sem_acesso' }, 401);
    const { data: membro } = await admin.from('equipe').select('email').eq('email', email).maybeSingle();
    if (!membro) return json({ erro: 'sem_acesso' }, 403);

    const chave = Deno.env.get('ANTHROPIC_API_KEY');
    if (!chave) return json({ erro: 'sem_chave' }, 503);

    const corpo = await req.json().catch(() => null);
    const mensagens = Array.isArray(corpo?.mensagens) ? corpo.mensagens : [];
    if (!mensagens.length) return json({ erro: 'pedido_invalido' }, 400);
    const completo = corpo?.modo === 'completo';
    const modelo = (completo ? Deno.env.get('MODELO_ESTUDO') : Deno.env.get('MODELO_CONVERSA')) || 'claude-sonnet-5-5';

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: modelo,
        max_tokens: completo ? 8000 : 3000,
        system: String(corpo?.system || 'Responda em português do Brasil.').slice(0, 20000),
        messages: mensagens.slice(-12).map((m: { role?: string; content?: unknown }) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content ?? '').slice(0, 300000),
        })),
        stream: true,
      }),
    });
    if (!r.ok || !r.body) {
      const detalhe = (await r.text().catch(() => '')).slice(0, 400);
      return json({ erro: 'api', status: r.status, detalhe }, 502);
    }
    return new Response(r.body, {
      headers: { ...CORS, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'x-modelo': modelo },
    });
  } catch (e) {
    return json({ erro: 'falha', detalhe: String(e).slice(0, 300) }, 500);
  }
});
