export const TOKEN_EXPIRE_TIME = 60 * 60 * 1000;

export function getExpireTime(): number {
  return Date.now() + TOKEN_EXPIRE_TIME;
}
