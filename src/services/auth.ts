import { getExpireTime } from "../config/authConfig";
import { getToken, removeToken } from "../utils/storage";
import * as jwtImport from "react-native-pure-jwt";

const jwt = (jwtImport as any).default ?? jwtImport;
const SECRET_KEY = "Secret-Key-dong";

export async function generateJWT(email: string) {
  const now = Date.now();
  const expired = getExpireTime();

  const payload = {
    email,
    iat: now,
    exp: expired,
  };

  try {
    return await jwt.sign(payload, SECRET_KEY, { alg: "HS256" });
  } catch (err) {
    console.error("Error in generateJWT:", err);
    throw err;
  }
}

export async function verifyJWT(token: string): Promise<boolean> {
  try {
    await jwt.decode(token, SECRET_KEY, { skipValidation: false });
    return true;
  } catch (err) {
    console.error("Invalid or expired token:", err);
    return false;
  }
}

export async function decodePayload(token: string) {
  try {
    const decoded = await jwt.decode(token, SECRET_KEY, { skipValidation: true });
    return decoded.payload;
  } catch {
    return null;
  }
}

export function generateRandomToken(length = 32) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length })
    .map(() => chars[Math.floor(Math.random() * chars.length)])
    .join("");
}

export async function isTokenExpired(token: string): Promise<boolean> {
  try {
    const decoded = await decodePayload(token);
    if (!decoded?.exp) return true;
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export async function getStoredUser() {
  const token = await getToken();
  if (!token) return null;

  const valid = await verifyJWT(token);
  if (!valid) {
    await removeToken();
    return null;
  }

  const payload = await decodePayload(token);
  return payload;
}