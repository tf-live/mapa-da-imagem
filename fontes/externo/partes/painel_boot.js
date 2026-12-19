// ================= início =================
$('pdfResp').hidden = false; $('pdfMapa').hidden = false;
$('atualizar').addEventListener('click', () => { if (sessao) carregarClientes(); });
async function aplicarSessao(s) {
  const antes = !!sessao; sessao = s;
  if (!sessao) { Store.clientes = []; Store.modo = 'local'; mostrarLogin(); modoVisual('Desconectado', false); return; }
  esconderLogin();
  if (!antes || Store.modo !== 'nuvem') await carregarClientes();
  rota();
}
if (!sb) {
  mostrarLogin(); $('fLogin').hidden = true;
  $('lAviso').textContent = configurado ? 'Não consegui carregar a biblioteca do banco de dados. Confira a internet e recarregue a página.' : 'O painel ainda não foi ligado ao banco de dados.';
  modoVisual('Sem banco de dados', false);
} else {
  mostrarLogin(); modoVisual('Conectando…', false);
  sb.auth.onAuthStateChange((evento, s) => {
    if (evento === 'INITIAL_SESSION' || evento === 'SIGNED_IN' || evento === 'SIGNED_OUT') setTimeout(() => aplicarSessao(s), 0);
    else sessao = s;
  });
}
