export function generateStringWithPrefix(prefix = 'user', length = 8) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let randomPart = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    randomPart += chars[randomIndex];
  }

  return `${prefix}_${randomPart}`;
}
