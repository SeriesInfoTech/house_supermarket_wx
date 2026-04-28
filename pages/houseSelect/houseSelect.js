// pages/houseSelect/houseSelect.js
Page({
  data: {
    serviceList: [
      {
        imageUrl: "	https://minio.hnssyin.cn/res/20260428/088727a81ece4a8a9fcaf50d5841a2d1.jpg", // 新房待售图片
        title: "新房待售",
        path: "/pages/houseNotSold/houseNotSold"
      },
      {
        imageUrl: "https://minio.hnssyin.cn/res/20260428/50a72aaba5924c1599f7963721c767ce.jpg", // 新房在售图片
        title: "新房在售",
        path: "/pages/houseSold/houseSold"
      },
      {
        imageUrl: "https://minio.hnssyin.cn/res/20260428/464271a847fc4e918fc795c82a146c5e.jpg", // 合同查询图片
        title: "合同查询",
        path: "/pages/contractAsk/contractAsk"
      },
      {
        imageUrl: "https://minio.hnssyin.cn/res/20260428/0d6315e3880a4d71898bf1d692442631.jpg", // 房源验真图片
        title: "房源验真",
        path: "/pages/houseTrue/houseTrue"
      }
    ]
  },
  navigateToPage(e) {
    console.log(e);
    const path = e.currentTarget.dataset.path;
    wx.navigateTo({
      url: path
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    wx.setNavigationBarTitle({
      title: '新房',
    })
    wx.setNavigationBarColor({
      frontColor: 'rgba(85, 85, 85, 1)',
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})