// ---- Estudo pelo ChatGPT: usa o plano que a equipe já paga, copiando e colando.
let gptModo = { tipo: 'completa', pergunta: '' };
async function copiarParaGPT(texto, status, aviso) {
  await copiar(texto, status, $('gptCaixa'));
  if (status.textContent === 'Texto copiado.') status.textContent = aviso;
}
$('gptCopiar').addEventListener('click', () => {
  const c = atual(); if (!c) return;
  gptModo = { tipo: 'completa', pergunta: '' };
  copiarParaGPT(contextoCaso(c) + '\n\n' + TAREFA, $('gptStatus'), 'Pedido copiado. Abra o ChatGPT, comece uma conversa nova e cole.');
});
$('gptCopiarPergunta').addEventListener('click', () => {
  const c = atual(), q = $('iaPergunta').value.trim(); if (!c) return;
  if (!q) { $('gptStatus2').textContent = 'Escreva a sua pergunta primeiro.'; return; }
  gptModo = { tipo: 'pergunta', pergunta: q };
  copiarParaGPT(textoPergunta(c, q), $('gptStatus2'), 'Pergunta copiada. Cole no ChatGPT e traga a resposta para o passo 3, lá em cima.');
});
$('gptGuardar').addEventListener('click', async () => {
  const c = atual(), texto = $('gptResposta').value.trim(); if (!c) return;
  if (!texto) { $('gptStatus').textContent = 'Cole primeiro a resposta do ChatGPT no campo acima.'; return; }
  const b = $('gptGuardar'); b.disabled = true;
  const ok = await salvarAnalise(c.id, { tipo: gptModo.tipo, pergunta: gptModo.pergunta, texto, nivel: 'ChatGPT' });
  b.disabled = false;
  if (!ok) { $('gptStatus').textContent = 'Não consegui guardar agora. Confira a internet e tente de novo.'; return; }
  if (gptModo.tipo === 'pergunta') { $('iaPergunta').value = ''; $('gptStatus2').textContent = ''; }
  $('gptResposta').value = ''; $('gptCaixa').hidden = true;
  $('gptStatus').textContent = 'Guardado no histórico desta cliente.';
  gptModo = { tipo: 'completa', pergunta: '' };
});
