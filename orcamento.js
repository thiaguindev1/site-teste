const form = document.querySelector('#form-orcamento');
const service = document.querySelector('#servico');
const message = document.querySelector('#mensagem');
const status = document.querySelector('#status');
const instructions = 'Copie a mensagem e cole na conversa da loja.';

function updateMessage() {
  const fields = new FormData(form);
  const serviceName = String(fields.get('servico')).trim();
  const neighborhood = String(fields.get('bairro')).trim();
  const measurements = String(fields.get('medidas')).trim();
  const lines = ['Olá! Vi o site da Mundo dos Vidros e gostaria de um orçamento para um projeto sob medida.'];

  if (serviceName) lines.push('Serviço: ' + serviceName + '.');
  if (neighborhood) lines.push('Bairro: ' + neighborhood + '.');
  if (measurements) lines.push('Medidas aproximadas: ' + measurements + '.');

  message.value = lines.join('\n');
  status.textContent = instructions;
}

form.addEventListener('input', updateMessage);
form.addEventListener('submit', (event) => event.preventDefault());

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    updateMessage();
    service.focus({ preventScroll: true });
  });
});

document.querySelector('#copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Mensagem copiada. Agora, abra o WhatsApp e cole na conversa.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'A mensagem foi selecionada. Use a opção Copiar do seu dispositivo.';
  }
});

updateMessage();
