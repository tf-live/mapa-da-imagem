# Mapa da Imagem · Polly Itacaramby

Sistema próprio do Mapa da Imagem: o formulário que as clientes respondem, o painel de estudo da Polly e o estudo com IA. Ele roda sozinho na internet, sem depender do Claude.

## Endereços

- **Formulário das clientes:** https://mapa-da-imagem-polly.netlify.app
- **Painel da Polly:** https://mapa-da-imagem-polly.netlify.app/painel

## Onde fica cada coisa

| Parte | Serviço | O que guarda |
|---|---|---|
| Site (formulário e painel) | Netlify, projeto `mapa-da-imagem-polly` | As páginas. Publica sozinho a cada mudança neste repositório. |
| Banco de dados | Supabase | Clientes, respostas, gráficos, anotações e estudos da IA. |
| Inteligência artificial | Anthropic (Claude), pela função `estudo` do Supabase | Nada: só lê o caso na hora do estudo. A chave fica guardada no Supabase. |

## Quem entra no painel

Só os e-mails da tabela `equipe` do Supabase (hoje: itacarambypolly@gmail.com, vmixtiago@gmail.com, abelezainteligente@gmail.com).

- **Primeira vez:** no painel, toque em **Primeiro acesso**, digite o e-mail e escolha uma senha (mínimo 8 caracteres).
- **Dar acesso a outra pessoa:** Supabase → Table Editor → `equipe` → Insert row → digite o e-mail em letras minúsculas. Depois a pessoa faz o Primeiro acesso.
- **Esqueceu a senha:** Supabase → Authentication → Users → apagar o usuário. Depois a pessoa faz o Primeiro acesso de novo.

## Estudo com IA

**Pelo ChatGPT (sem custo extra):** na ficha da cliente, aba *Estudo com IA*, toque em *Copiar pedido do estudo*, cole numa conversa nova do ChatGPT e traga a resposta de volta em *Cole aqui a resposta do ChatGPT* → *Guardar no histórico*. Para perguntas, escreva a pergunta e use *Copiar para o ChatGPT*.

**IA automática (opcional, paga por uso):** escreve o estudo dentro do painel. Para ligar:

1. Crie uma chave em https://console.anthropic.com (é preciso ter créditos na conta).
2. Cole a chave no Supabase → Edge Functions → Secrets, com o nome `ANTHROPIC_API_KEY`.
3. Opcional: `MODELO_ESTUDO` (estudo completo) e `MODELO_CONVERSA` (perguntas). Sem eles, o sistema usa `claude-sonnet-5-5`.

A chave nunca vai para o site nem para este repositório.

## Segurança

- O formulário público só consegue **enviar** respostas novas. Não lê, não altera e não apaga nada.
- O painel exige login, e o banco só mostra os dados para quem está na tabela `equipe` (Row Level Security).
- O endereço e a chave que aparecem em `publico/config.js` são públicos por natureza (chave *publishable* do Supabase). As chaves secretas ficam só no Supabase.

## Custos

Netlify e Supabase no plano gratuito. A IA é paga por uso na Anthropic. O plano gratuito do Supabase pausa depois de 7 dias sem uso; a função `manter-ativo` do Netlify dá um sinal de vida todo dia para isso não acontecer.

## Pastas

- `publico/` · o site publicado (gerado, não editar à mão)
- `netlify/functions/manter-ativo.mjs` · o sinal de vida diário (gerado)
- `supabase/migracao.sql` · tabelas, regras de acesso e funções do banco
- `supabase/functions/` · as funções `estudo` (IA) e `primeiro-acesso` (criar login)
- `fontes/src/` · conteúdo do mapa, estudo do livro, perguntas e as versões do Claude
- `fontes/externo/` · as partes do site externo e o script que gera `publico/`

## Atualizar o site

1. Altere os arquivos em `fontes/`.
2. Rode `python3 fontes/externo/build_externo.py` (lê o endereço do Supabase e o WhatsApp da Polly de `fontes/externo/config.json`).
3. Envie para este repositório. O Netlify publica sozinho em cerca de 1 minuto.
