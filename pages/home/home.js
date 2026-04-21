// pages/home/home.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    activeCategory: "new",
    showLoginModal: false
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) { },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.checkLoginStatus()
  },

  checkLoginStatus() {
    const isLogin = wx.getStorageSync('isLogin')

    if (!isLogin) {
      setTimeout(() => {
        this.setData({
          showLoginModal: true
        })
      }, 300)
    }
  },

  onCloseLogin() {
    this.setData({
      showLoginModal: false
    })
  },

  onLoginSuccess() {
    this.setData({
      showLoginModal: false
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() { },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() { },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() { },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() { },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() { },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() { },
  onCategoryChange(e) {
    this.setData({ activeCategory: e.detail.key });
  },
  onMoreHouse(e) {
    const cat = e.detail.category;
    const map = {
      new: "/pages/houseSelect/houseSelect",
      second: "/pages/secondHouse/secondHouse",
      rent: "/pages/houseRent/houseRent",
    };
    const url = map[cat] || "/pages/houseMarket/houseMarket";
    wx.navigateTo({ url });
  },
});
