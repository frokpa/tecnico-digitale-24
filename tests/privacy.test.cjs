const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'privacy.js'), 'utf8');
function setup({saved = null, blocked = false, service = 'edilizia'} = {}) {
  const events = {};
  const obj = (name, initial = {}) => ({...initial, addEventListener: (event, fn) => events[name + ':' + event] = fn});
  const banner = obj('banner', {hidden: true});
  const dismiss = obj('dismiss', {focus() {}});
  const settings = obj('settings');
  const gate = obj('gate', {reportValidity: () => true});
  const checkbox = obj('checkbox', {checked: false});
  const button = obj('button', {disabled: true});
  const elements = {'cookie-banner': banner, 'cookie-dismiss': dismiss, 'wa-contact-form': gate, 'wa-privacy': checkbox, 'wa-continue': button};
  let stored = saved, dest;
  vm.runInNewContext(script, {
    document: {getElementById: id => elements[id], querySelectorAll: () => [settings]},
    localStorage: {getItem: () => {if (blocked) throw Error(); return stored;}, setItem: (key, value) => {if (blocked) throw Error(); assert.equal(key,'td24-cookie-notice-v1'); stored = value;}},
    URLSearchParams, window: {location: {search: '?servizio=' + encodeURIComponent(service), assign: url => dest = url}}
  });
  return {banner, button, checkbox, events, stored: () => stored, dest: () => dest, submit: () => events['gate:submit']({preventDefault(){}})};
}
test('avviso tecnico e riapertura preferenze', () => {
  const app = setup(); assert.equal(app.banner.hidden,false);
  app.events['dismiss:click'](); assert.equal(app.banner.hidden,true); assert.equal(app.stored(),'seen');
  app.events['settings:click'](); assert.equal(app.banner.hidden,false);
  assert.equal(setup({saved:'seen'}).banner.hidden,true);
});
test('avviso funziona anche con memoria locale bloccata', () => {
  const app=setup({blocked:true}); assert.equal(app.banner.hidden,false);
  app.events['dismiss:click'](); assert.equal(app.banner.hidden,true);
});
test('WhatsApp bloccato senza presa visione, link corretto dopo la spunta', () => {
  const app=setup(); assert.equal(app.button.disabled,true); app.submit(); assert.equal(app.dest(),undefined);
  app.checkbox.checked=true; app.events['checkbox:change'](); assert.equal(app.button.disabled,false); app.submit();
  const url=new URL(app.dest()); assert.equal(url.origin+url.pathname,'https://wa.me/393278356233'); assert.match(url.searchParams.get('text'),/Pratiche edilizie/);
});
test('parametri non riconosciuti non sono inoltrati a WhatsApp', () => {
  const app=setup({service:'__proto__'}); app.checkbox.checked=true; app.submit();
  assert.equal(app.dest(),'https://wa.me/393278356233');
});
test('pagine senza risorse esterne automatiche né link WhatsApp diretti', () => {
  for (const name of fs.readdirSync(root).filter(n=>n.endsWith('.html'))) {
    const html=fs.readFileSync(path.join(root,name),'utf8');
    assert.doesNotMatch(html,/<(?:script|img|iframe|source)\b[^>]*(?:src|href)\s*=\s*["']https?:\/\//i,name);
    assert.doesNotMatch(html,/<link\b(?=[^>]*rel\s*=\s*["'](?:stylesheet|preconnect|dns-prefetch|prefetch|preload)["'])[^>]*href\s*=\s*["']https?:\/\//i,name);
    assert.doesNotMatch(html,/href\s*=\s*["']https:\/\/wa\.me\//i,name);
    assert.match(html,/privacy-policy\.html/,name);
    assert.match(html,/cookie-policy\.html/,name);
  }
});
