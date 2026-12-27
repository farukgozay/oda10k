import test from 'node:test';
import assert from 'node:assert/strict';
import { toCredentials, usernameKey } from '../js/core/credentials.js';

const DOMAIN = 'oda10k.example';

test('büyük-küçük harf, boşluk ve ı/i farkı aynı hesaba gider', () => {
  for (const name of ['Işık Ali', 'IŞIK ALİ', ' işik  ali ', 'ışık alı']) assert.equal(usernameKey(name), 'işik ali');
});

test('tek harfli ad ve şifre, emoji ve uzun ad Firebase sınırlarına uyar', async () => {
  for (const name of ['a', '🦆', 'çok uzun bir kullanıcı adı '.repeat(10)]) {
    const { email, password } = await toCredentials(name, '1', DOMAIN);
    assert.match(email, /^[0-9a-f]{40}@oda10k\.example$/);
    assert.equal(password.length, 64);
  }
});

test('farklı ad farklı hesap, farklı şifre farklı anahtar üretir', async () => {
  const [a, b, c] = await Promise.all([toCredentials('ali', '1', DOMAIN), toCredentials('veli', '1', DOMAIN), toCredentials('ali', 'A', DOMAIN)]);
  assert.notEqual(a.email, b.email);
  assert.notEqual(a.password, b.password);
  assert.equal(a.email, c.email);
  assert.notEqual(a.password, c.password);
});

test('boş ad ya da şifre reddedilir', async () => {
  await assert.rejects(toCredentials('  ', '1', DOMAIN), /Kullanıcı adını yaz/);
  await assert.rejects(toCredentials('ali', '', DOMAIN), /Şifreni yaz/);
});
