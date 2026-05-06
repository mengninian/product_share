// 开发环境使用 localhost，正式环境替换为你的服务器域名
const BASE_URL = 'http://localhost:3000';

function request(path, data) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + path,
      method: 'POST',
      header: { 'Content-Type': 'application/json' },
      data,
      success(res) {
        if (res.statusCode === 200 && res.data && res.data.code === 200) {
          resolve(res.data.data);
        } else {
          reject(res.data || { message: 'request failed' });
        }
      },
      fail(err) {
        reject(err);
      },
    });
  });
}

function createShare(productId, productName, userId) {
  return request('/api/share/create', { productId, productName, userId });
}

function decodeShare(code) {
  return request('/api/share/decode', { code });
}

module.exports = { createShare, decodeShare };
