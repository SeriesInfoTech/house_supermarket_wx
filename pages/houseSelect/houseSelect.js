// pages/houseSelect/houseSelect.js
Page({
  data: {
    serviceList: [
      {
        imageUrl: "	https://3wt.img.zhangtiandi.cn/2025/11-28/39b92361ecc34bc98a6c8e14a2a4f2533wcn734264.jpeg", // 新房待售图片
        title: "新房待售",
        path: "/pages/houseNotSold/houseNotSold"
      },
      {
        imageUrl: "https://3wt.img.zhangtiandi.cn/2025/11-28/da93fefda0a047d7bfd541f6da3917ec3wcn712992.jpeg", // 新房在售图片
        title: "新房在售",
        path: "/pages/houseSold/houseSold"
      },
      {
        imageUrl: "/images/houseSelect/search.png", // 合同查询图片
        title: "合同查询",
        path: "/pages/contractAsk/contractAsk"
      },
      {
        imageUrl: "https://3wt.img.zhangtiandi.cn/2025/11-28/14129420cdd34197bd0b2fae658fb3293wcn734264.jpeg", // 房源验真图片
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