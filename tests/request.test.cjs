const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '../request.js'), 'utf8');
function setup(valid = true) {
  const elements = {
    'request-form': {reportValidity: () => valid, addEventListener: (_, fn) => elements.submit = fn},
    'request-privacy': {checked: true},
    profile: {value: 'Impresa edile'},
    service: {value: 'Verbali e report'},
    urgency: {value: 'Da concordare'},
    description: {value: '  4 verbali / mese & foto  '}
  };
  let destination, click, prevented = false;
  const link = {dataset: {service: 'Pacchetto Pro'}, addEventListener: (_, fn) => click = fn};
  vm.runInNewContext(script, {
    document: {getElementById: id => elements[id], querySelectorAll: () => [link]},
    window: {location: {assign: url => destination = url}}
  });
  return {elements, click, submit: () => elements.submit({preventDefault: () => prevented = true}), result: () => ({destination, prevented})};
}
test('genera messaggio WhatsApp codificato con numero corretto', () => {
  const app = setup(); app.click(); app.submit();
  const {destination, prevented} = app.result();
  const url = new URL(destination);
  assert.equal(url.origin + url.pathname, 'https://wa.me/393278356233');
  assert.match(url.searchParams.get('text'), /Servizio: Pacchetto Pro/);
  assert.match(url.searchParams.get('text'), /4 verbali \/ mese & foto/);
  assert.equal(prevented, true);
});
test('non apre WhatsApp se il modulo non è valido', () => {
  const app = setup(false); app.submit();
  assert.equal(app.result().destination, undefined);
});
test('omette descrizione vuota', () => {
  const app = setup(); app.elements.description.value = ' '; app.submit();
  assert.doesNotMatch(new URL(app.result().destination).searchParams.get('text'), /Descrizione:/);
});

test('non apre WhatsApp senza presa visione privacy', () => {
  const app = setup(); app.elements['request-privacy'].checked = false; app.submit();
  assert.equal(app.result().destination, undefined);
});
