export interface CreateShareRequest {
  productId: string;
  productName: string;
  userId?: string;
}

export interface CreateShareResponse {
  code: number;
  data: {
    shareText: string;
    shareCode: string;
  };
  message: string;
}

export interface DecodeShareRequest {
  code: string;
}

export interface DecodeShareResponse {
  code: number;
  data: {
    productId: string;
    productName: string;
    expired: boolean;
  } | null;
  message: string;
}

export interface SharePayload {
  productId: string;
  productName: string;
  timestamp: number;
  salt: string;
  version: number;
}
