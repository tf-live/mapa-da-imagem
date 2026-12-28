# Mapa da Imagem · Polly Itacaramby

Sistema próprio do Mapa da Imagem: o formulário que as clientes respondem, o painel de estudo da Polly e o estudo com IA. Ele roda sozinho na internet, sem depender do Claude.

## Endereços

- **Formulário das clientes:** https://mapa-da-imagem-polly.netlify.app
- **Painel da Polly:** https://mapa-da-imagem-polly.netlify.app/painel
- **Kit da marca (logos para baixar):** https://mapa-da-imagem-polly.netlify.app/marca/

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

## O Mapa da Imagem em PDF (para a cliente)

O PDF no modelo da Polly: capa, gráfico, estilos, mensagem e contato (5 páginas; 6 quando quatro ou cinco estilos empatam).

- **No formulário:** a cliente que envia o mapa dos traços de caráter confirma os cinco percentuais (o site tenta ler sozinho quando o arquivo é um PDF com texto; numa foto, ela digita) e baixa o Mapa na tela final. Sem o arquivo ou sem os percentuais, o Mapa não é gerado.
- **No painel:** ficha da cliente → aba **Mapa da Imagem** → cartão **Mapa em PDF**. A Polly gera o mesmo arquivo quando quiser, com o texto da capa editável e uma foto opcional na página 4. O cartão avisa se a cliente já pôde baixar o Mapa pelo formulário.
- **Estilos que entram:** as 2 maiores pontuações. Se a 3ª for igual à 2ª, ela entra também. A mesma regra vale para o relatório completo.
- **Percentuais da cliente:** chegam dentro das respostas (`resp.tracosPerc`) e viram o gráfico da ficha com o aviso *Percentuais informados pela cliente. Confira com o arquivo dela*. O gráfico lançado pela Polly nunca é trocado por eles.
- **Textos:** estilos, mensagem e contato estão em `fontes/externo/mapa-pdf.js`, como a Polly escreveu. O texto da capa é montado só com o que a cliente respondeu.
- **Navegador interno do Instagram, TikTok e outros:** quando ele não deixa salvar arquivos, as páginas aparecem na tela, com um botão para pedir o PDF pelo WhatsApp.

## O relatório completo

Na ficha da cliente, aba **Mapa da Imagem**:

1. **Parte 1 · O gráfico:** lance os cinco percentuais do mapa dos traços de caráter (soma 100%, aceitando 99% ou 101% por arredondamento). Entram na combinação as 2 maiores pontuações (e a 3ª, se for igual à 2ª); dá para incluir ou tirar um estilo à mão. O Psicopata pode ser o principal ou um secundário quando está entre as maiores; fora delas, com 15% ou mais, entra só como modificador. Nos dois casos, o sistema sugere a direção A ou B e a Polly confirma.
2. **Montar o rascunho:** pelo método (textos da Polly, na hora) ou pelo ChatGPT (copiar o pedido, colar no ChatGPT e trazer a resposta).
3. **Revisar:** todas as partes podem ser editadas. As dificuldades da Parte 3 podem ser marcadas ou desmarcadas.
4. **Salvar versão e baixar o PDF.** As versões ficam em *Mapas anteriores*.

As regras, os textos da Polly e os rascunhos para revisar estão na aba **Textos e regras**.

### Contagem de "Suas percepções"

As 15 frases do formulário são contadas por estilo (3 frases para cada um). Cada frase vale de 0 (nada a ver comigo) a 4 pontos (totalmente eu), então cada estilo vai de 0 a 12. A contagem aparece na ficha, ao lado do gráfico, e entra no relatório em *Como você se percebe*. Ela não muda os percentuais da análise corporal. Quando a cliente ainda não tem o mapa dos traços, o botão *Usar a contagem como gráfico* monta um gráfico inicial com ela.

### O arquivo do mapa dos traços de caráter

No fim do formulário, a cliente informa se já tem o mapa feito por uma analista corporal. Há dois modos, escolhidos por `envioDoMapa` em `fontes/externo/config.json` (hoje `true`, desde 26/12/2026):

- **`false`:** a cliente manda o arquivo pelo WhatsApp da Polly, por um botão na tela final.
- **`true`:** a cliente envia o arquivo no próprio formulário (PDF ou foto, até 3 arquivos de 10 MB). Ele fica na pasta privada `tracos` do Supabase, separado por ficha, e aparece na aba *Mapa da Imagem* da cliente. A pasta e as permissões estão no trecho "Mapa dos traços de caráter" de `supabase/migracao.sql`.

## Estudo com IA

**Pelo ChatGPT (sem custo extra):** na ficha da cliente, aba *Estudo com IA*, toque em *Copiar pedido do estudo*, cole numa conversa nova do ChatGPT e traga a resposta de volta em *Cole aqui a resposta do ChatGPT* → *Guardar no histórico*. Para perguntas, escreva a pergunta e use *Copiar para o ChatGPT*.

**IA automática (opcional, paga por uso):** escreve o estudo dentro do painel. Para ligar:

1. Crie uma chave em https://console.anthropic.com (é preciso ter créditos na conta).
2. Cole a chave no Supabase → Edge Functions → Secrets, com o nome `ANTHROPIC_API_KEY`.
3. Opcional: `MODELO_ESTUDO` (estudo completo) e `MODELO_CONVERSA` (perguntas). Sem eles, o sistema usa `claude-sonnet-5-5`.

A chave nunca vai para o site nem para este repositório.

## Segurança

- O formulário público só consegue **enviar** respostas novas. Não lê, não altera e não apaga nada.
- Com o envio do mapa dos traços ligado, o formulário só consegue **enviar** arquivos para uma ficha recém-criada (até 30 dias, no máximo 3). Só a equipe vê, baixa e apaga. Ao excluir uma cliente, os arquivos dela saem junto.
- O painel exige login, e o banco só mostra os dados para quem está na tabela `equipe` (Row Level Security).
- O endereço e a chave que aparecem em `publico/config.js` são públicos por natureza (chave *publishable* do Supabase). As chaves secretas ficam só no Supabase.

## A marca

O logo é a silhueta feminina sobre a concha, com a estrela no alto e o nome "Mapa da Imagem", em dourado sobre preto. A Polly enviou a arte em dezembro de 2026; ela fica guardada como veio em `fontes/marca/original/logo-mapa-da-imagem.png`.

- **Onde aparece:** capa do formulário (logo completo), abertura de cada capítulo, telas finais e marca d'água das perguntas (símbolo, sem o nome), capas dos PDFs, cabeçalho do painel, ícone da aba e do celular (o perfil com a estrela) e a imagem que aparece quando o link é enviado no WhatsApp.
- **Arquivos:** todos ficam em `fontes/marca/arquivos/` e vão para o site em `/marca/`. A página `/marca/` mostra cada um com botão de baixar.
- **Trocar ou ajustar o logo no futuro:** troque a imagem em `fontes/marca/original/`, confira os recortes em `fontes/marca/gerar.py`, rode `python3 fontes/marca/gerar.py` e depois `python3 fontes/externo/montar.py`. Os nomes dos arquivos continuam os mesmos, então o site inteiro já usa o logo novo.
- **Prévia do link:** se a imagem mudar, aumente o número em `compartilhar.jpg?v=2` no `fontes/externo/formulario.html`, para o WhatsApp e as redes buscarem a nova.
- **Logo anterior** (rosa dos ventos com a figura vitruviana): está no histórico do repositório, na versão `f20ea47`.
- **Domínio próprio:** se o site ganhar um endereço novo, troque `siteUrl` em `fontes/externo/config.json` e rode o `montar.py`, para a prévia do link no WhatsApp apontar para o endereço certo.
- **Painel como app no celular:** no navegador do celular, abra o painel e escolha "Adicionar à tela de início". Ele abre no navegador, para PDFs e downloads funcionarem normalmente.

## Custos

Netlify e Supabase no plano gratuito. A IA é paga por uso na Anthropic. O plano gratuito do Supabase pausa depois de 7 dias sem uso; a função `manter-ativo` do Netlify dá um sinal de vida todo dia para isso não acontecer.

## Pastas

- `publico/` · o site publicado (gerado, não editar à mão)
- `netlify/functions/manter-ativo.mjs` · o sinal de vida diário (gerado)
- `supabase/migracao.sql` · tabelas, regras de acesso e funções do banco
- `supabase/functions/` · as funções `estudo` (IA) e `primeiro-acesso` (criar login)
- `fontes/externo/formulario.html` e `fontes/externo/painel.html` · as duas páginas do site
- `fontes/externo/metodo.js` · o método da Polly: estilos, regras, combinações, dificuldades e princípios
- `fontes/externo/mapa-pdf.js` · o Mapa da Imagem em PDF, usado pelo formulário e pelo painel: textos, regra das maiores pontuações e desenho das páginas
- `fontes/marca/pdf/` · fontes (Montserrat e Playfair Display, licença livre OFL), a silhueta e a foto de perfil usadas nesse PDF
- `fontes/externo/montar.py` · gera `publico/` e a função do Netlify
- `fontes/src/schema.js` e `fontes/src/livro.js` · as perguntas do formulário e o estudo do livro
- `fontes/marca/` · o logo: `original/` (a arte enviada pela Polly), `gerar.py` (gera todos os arquivos), `kit.html` (a página do kit) e `arquivos/` (os arquivos prontos)
- `fontes/src/` (demais arquivos) · a primeira versão, que rodava dentro do Claude

## Atualizar o site

1. Altere os arquivos em `fontes/`.
2. Rode `python3 fontes/externo/montar.py` (lê o endereço do Supabase, o WhatsApp da Polly, o endereço do site e o modo de envio do mapa dos traços de `fontes/externo/config.json`). Se mexeu no logo, rode antes `python3 fontes/marca/gerar.py`.
3. Envie para este repositório. O Netlify publica sozinho em cerca de 1 minuto. Para saber se terminou, abra `/config.js` no site: a versão da primeira linha é a mesma que o `montar.py` mostrou.
