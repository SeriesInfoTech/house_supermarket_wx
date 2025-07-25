// pages/news-detail/news-detail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    newsId: '',
    dataCategory: 'ask' // 数据类别：ask(楼市资讯) 或 land(土地相关)
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const { id, category } = options;
    if (id) {
      this.setData({
        newsId: id,
        dataCategory: category || 'ask' // 默认为楼市资讯
      });
    } else {
      wx.showToast({
        title: '缺少新闻ID参数',
        icon: 'none'
      });
      // 延迟返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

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
    return {
      title: '楼市资讯详情',
      path: `/pages/news-detail/news-detail?id=${this.data.newsId}`
    };
  }
})
