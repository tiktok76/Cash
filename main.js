function irParaPagamento() {
  document.querySelector('.hero').style.display = 'none';
  document.getElementById('pagamento').classList.remove('oculto');
}

function copiarPix() {
  const pixInput = document.getElementById('pixKey');
  pixInput.select();
  pixInput.setSelectionRange(0, 99999);
  document.execCommand('copy');
  alert('Chave PIX copiada com sucesso!');
}