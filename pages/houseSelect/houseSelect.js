// pages/houseSelect/houseSelect.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    serviceList: [
      {
        imageUrl: "https://img.js.design/assets/img/67e6492beee5509f9b510658.png#5bf469f3b4fefc416e6ed88a1b733f84",
        title: "商品房待售",
        background: "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(198, 228, 218, 0.51) 50%,rgba(122, 195, 176, 1) 100%);",
        path: "/pages/houseNotSold/houseNotSold"
      },

      {
        imageUrl: "https://img.js.design/assets/img/67e6496deee5509f9b512086.png#5de6c4d0f1cccc2cfd6052322e5b2e2a",
        title: "商品房在售",
        background: "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(138, 138, 138, 0.2) 50%, rgba(153, 153, 153, 0.05) 100%);",
        path: "/pages/houseSold/houseSold"
      },
      {
        imageUrl: "https://img.js.design/assets/img/67e64a1327277df437bca361.png#b8ec19d690c00339930db0d83872ccf1",
        title: "合同查询",
        background: "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 161, 97, 0.2) 100%);",
        path: "/pages/contractAsk/contractAsk"
      },
      {
        imageUrl: "https://img.js.design/assets/img/67e649d1eee5509f9b513c45.png#b0029b43debff647db99891754b58e30",
        title: "房源验真",
        background: "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(18, 144, 255, 0.07) 93.9%, rgba(0, 136, 255, 0) 100%);",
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
      title: '商品房',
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