Page({
  data: {
    productId: '',
    product: null,
    loading: true,
  },

  onLoad(options) {
    const productId = options.id || '';
    this.setData({ productId });

    if (productId) {
      this.loadProduct(productId);
    } else {
      this.setData({ loading: false });
      wx.showToast({ title: '缺少商品信息', icon: 'none' });
    }
  },

  loadProduct(productId) {
    // TODO: 替换为真实的产品接口
    this.setData({
      loading: false,
      product: {
        id: productId,
        name: '示例商品 - ' + productId,
        price: '99.00',
        images: [],
      },
    });
  },

  goBack() {
    wx.navigateBack({
      fail() {
        wx.redirectTo({ url: '/pages/index/index' });
      },
    });
  },

  onShareAppMessage() {
    return {
      title: this.data.product ? this.data.product.name : '好物分享',
      path: `/pages/product-detail/product-detail?id=${this.data.productId}`,
    };
  },
});
