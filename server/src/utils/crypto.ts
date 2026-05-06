import crypto from 'crypto';
import dotenv from 'dotenv';
import { SharePayload } from '../types';

dotenv.config();

const AES_KEY = Buffer.from(process.env.AES_KEY || '', 'utf8');
const AES_IV = Buffer.from(process.env.AES_IV || '', 'utf8');
const SHARE_CODE_TTL = Number(process.env.SHARE_CODE_TTL) || 24;
const VERSION = 1;

function base64UrlEncode(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function base64UrlDecode(str: string): Buffer {
  let s = str.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Buffer.from(s, 'base64');
}

export function encrypt(productId: string, productName: string): string {
  const payload: SharePayload = {
    productId,
    productName,
    timestamp: Date.now(),
    salt: crypto.randomBytes(4).toString('hex'),
    version: VERSION,
  };

  const cipher = crypto.createCipheriv('aes-256-cbc', AES_KEY, AES_IV);
  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(payload), 'utf8'),
    cipher.final(),
  ]);

  // 格式: V{version}_{base64url}
  return `V${VERSION}_${base64UrlEncode(encrypted)}`;
}

export function decrypt(shareCode: string): { success: true; payload: SharePayload } | { success: false; error: string } {
  try {
    const match = shareCode.match(/^V(\d+)_(.+)$/);
    if (!match) return { success: false, error: 'invalid share code format' };

    const version = parseInt(match[1], 10);
    if (version !== VERSION) return { success: false, error: 'unsupported version' };

    const encrypted = base64UrlDecode(match[2]);
    const decipher = crypto.createDecipheriv('aes-256-cbc', AES_KEY, AES_IV);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);

    const payload: SharePayload = JSON.parse(decrypted.toString('utf8'));

    // 时效性校验
    if (payload.timestamp) {
      const elapsed = (Date.now() - payload.timestamp) / (1000 * 60 * 60);
      if (elapsed > SHARE_CODE_TTL) {
        return { success: false, error: 'share code expired' };
      }
    }

    return { success: true, payload };
  } catch {
    return { success: false, error: 'decrypt failed' };
  }
}
