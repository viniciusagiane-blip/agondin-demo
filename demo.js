'use strict';

const products = {
  luminaria: { id: 'DEMO-101', name: 'Luminária Aurora', category: 'Iluminação', fact: 'iluminação de apoio para a mesa de trabalho' },
  organizador: { id: 'DEMO-102', name: 'Organizador Horizonte', category: 'Organização', fact: 'divisórias para separar objetos do dia a dia' },
  garrafa: { id: 'DEMO-103', name: 'Garrafa Brisa', category: 'Utilidades', fact: 'formato compacto para carregar na mochila' }
};
const get = id => document.getElementById(id);
const steps = ['registration', 'draft', 'review'];
let product = null;

function showStep(target) {
  const current = steps.indexOf(target);
  for (const [index, name] of steps.entries()) {
    get(name).hidden = index !== current;
    const label = get('step-' + name);
    label.toggleAttribute('data-done', index < current);
    if (index === current) label.setAttribute('aria-current', 'step');
    else label.removeAttribute('aria-current');
  }
  get(target + '-title').focus();
}

function updateProduct() {
  const selected = products[get('product').value];
  get('product-id').textContent = selected.id;
  get('category').textContent = selected.category;
}

function clearDraft() {
  get('caption').value = '';
  get('draft-editor').hidden = true;
  get('draft-error').textContent = '';
  get('review-status').textContent = '';
  get('review-text').textContent = '';
  get('approve').disabled = false;
  get('revise').disabled = false;
  get('restart').hidden = true;
}

get('product').addEventListener('change', updateProduct);
get('register').addEventListener('click', () => {
  const selection = products[get('product').value];
  if (product !== selection) clearDraft();
  product = selection;
  showStep('draft');
});
get('back-registration').addEventListener('click', () => showStep('registration'));
get('generate').addEventListener('click', () => {
  get('caption').value = product.name + ' — ' + product.fact + '. Exemplo de conteúdo para revisão.';
  get('draft-error').textContent = '';
  get('draft-editor').hidden = false;
  get('caption').focus();
});
get('send').addEventListener('click', () => {
  const caption = get('caption').value.trim();
  if (!caption) {
    get('draft-error').textContent = 'Preencha o texto antes de enviar à revisão.';
    get('caption').focus();
    return;
  }
  get('draft-error').textContent = '';
  get('review-text').textContent = caption;
  showStep('review');
});
get('approve').addEventListener('click', () => {
  get('review-status').textContent = 'Rascunho aprovado na demonstração. Nenhum conteúdo foi publicado.';
  get('approve').disabled = true;
  get('revise').disabled = true;
  get('restart').hidden = false;
  get('restart').focus();
});
get('revise').addEventListener('click', () => {
  showStep('draft');
  get('draft-error').textContent = 'Ajustes solicitados. Edite o texto e envie novamente para revisão.';
  get('caption').focus();
});
get('restart').addEventListener('click', () => {
  clearDraft();
  product = null;
  get('product').selectedIndex = 0;
  updateProduct();
  showStep('registration');
});
updateProduct();

