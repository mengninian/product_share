App({
  globalData: {
    pendingProductId: null,
  },

  onLaunch() {
    // 不在 onLaunch 中读取剪贴板（新版微信要求用户手势授权）
    // 剪贴板识别改为在首页手动粘贴触发
  },
});
