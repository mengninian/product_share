import { Router, Request, Response } from 'express';
import { encrypt, decrypt } from '../utils/crypto';
import {
  CreateShareRequest,
  CreateShareResponse,
  DecodeShareRequest,
  DecodeShareResponse,
} from '../types';

const router = Router();
const APP_NAME = process.env.APP_NAME || '好物分享';

router.post('/api/share/create', (req: Request, res: Response) => {
  const { productId, productName, userId } = req.body as CreateShareRequest;

  if (!productId || !productName) {
    const resp: CreateShareResponse = {
      code: 400,
      data: { shareText: '', shareCode: '' },
      message: 'productId and productName are required',
    };
    return res.status(400).json(resp);
  }

  const shareCode = encrypt(productId, productName);
  const shareText = `【${productName}】复制这条消息，打开${APP_NAME}小程序查看详情 ￥${shareCode}￥`;

  const resp: CreateShareResponse = {
    code: 200,
    data: { shareText, shareCode },
    message: 'ok',
  };

  return res.json(resp);
});

router.post('/api/share/decode', (req: Request, res: Response) => {
  const { code } = req.body as DecodeShareRequest;

  if (!code) {
    const resp: DecodeShareResponse = {
      code: 400,
      data: null,
      message: 'code is required',
    };
    return res.status(400).json(resp);
  }

  const result = decrypt(code);

  if (!result.success) {
    const resp: DecodeShareResponse = {
      code: result.error === 'share code expired' ? 410 : 400,
      data: null,
      message: result.error,
    };
    return res.status(resp.code).json(resp);
  }

  const resp: DecodeShareResponse = {
    code: 200,
    data: {
      productId: result.payload.productId,
      productName: result.payload.productName,
      expired: false,
    },
    message: 'ok',
  };
  return res.json(resp);
});

export default router;
