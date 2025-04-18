// pages/contact/contact.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    itemList:[
      {id:1,image:'/images/contact/收藏.png',name:'收藏'},
      {id:2,image:'/images/contact/浏览量.png',name:'浏览'},
      {id:3,image:'/images/contact/我的交易.png',name:'我的交易'}
    ],
    settingList:[
      { icon: 'icon-yijianfankui', title: '意见反馈' },
      { icon: 'icon-xitongshezhi', title: '系统设置' }, 
      { icon: 'icon-guanyuwomen', title: '关于我们' }  
    ]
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
      title: '我的',
    })
    wx.setNavigationBarColor({
      frontColor:'#333'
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