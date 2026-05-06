const { extractCodeFromText } = require('../../utils/share-parser');
const { decodeShare } = require('../../utils/api');

Page({
  data: {
    shareInput: '',
    productInfo: null,
    loading: false,
  },

  onShow() {
    // 检查全局缓存的分享数据
    const app = getApp();
    if (app.globalData.pendingProductId) {
      wx.navigateTo({
        url: `/pages/product-detail/product-detail?id=${app.globalData.pendingProductId}`,
      });
      app.globalData.pendingProductId = null;
      app.globalData.pendingProductName = null;
    }
  },

  onInputChange(e) {
    this.setData({ shareInput: e.detail.value });
  },

  onPasteAndParse() {
    const text = this.data.shareInput;
    if (!text) return wx.showToast({ title: '请先粘贴分享文案', icon: 'none' });

    const code = extractCodeFromText(text);
    if (!code) return wx.showToast({ title: '未识别到有效的分享内容', icon: 'none' });

    this.setData({ loading: true });
    decodeShare(code)
      .then((data) => {
        this.setData({ loading: false });
        wx.navigateTo({
          url: `/pages/product-detail/product-detail?id=${data.productId}`,
        });
      })
      .catch(() => {
        this.setData({ loading: false });
        wx.showToast({ title: '分享链接已过期或无效', icon: 'none' });
      });
  },
});
