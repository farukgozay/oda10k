const EMAIL_LENGTH = 40;

/** "Ali", "ALİ" ve "alı" aynı hesaptır: telefon klavyesi ilk harfi büyütse de giriş çalışır. */
export const usernameKey = (name) =>
  name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr').replaceAll('ı', 'i');

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Firebase e-posta ve en az 6 karakterlik şifre ister. İkisi de burada üretilir;
 * böylece kullanıcı adı ve şifre her uzunlukta, her karakterle yazılabilir.
 */
export async function toCredentials(name, password, domain) {
  const key = usernameKey(name);
  if (!key) throw new Error('Kullanıcı adını yaz.');
  if (!password) throw new Error('Şifreni yaz.');
  const [id, secret] = await Promise.all([sha256(`ad:${key}`), sha256(`sifre:${key}:${password}`)]);
  return { email: `${id.slice(0, EMAIL_LENGTH)}@${domain}`, password: secret };
}
