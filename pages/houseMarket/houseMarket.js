// pages/houseMarket/houseMarket.js
Page({
  isExpanded:false,
  /**
   * 页面的初始数据
   */
  data: {
    activeIndex: 1,
    activeFilter: null,
    filterList: [
      { id: 1, title: '区域', iconClass: 'icon-xiangxia1' },
      { id: 2, title: '面积', iconClass: 'icon-xiangxia1' },
      { id: 3, title: '价格', iconClass: 'icon-xiangxia1' },
      { id: 4, title: '类型', iconClass: 'icon-xiangxia1' },
      { id: 5, title: '装修', iconClass: 'icon-xiangxia1' }
    ],
    
    navList: [
      { id: 1, name: '区域' },
      { id: 2, name: '面积' },
      { id: 3, name: '价格' },
      { id: 4, name: '类型' },
      { id: 5, name: '装修' },
    ],
    houses: [
      {
        imgUrl: "https://img.js.design/assets/img/67dc24d3e2d88ad539013782.png#c3c445d64cecce20c1a0265e7a08d468",
        status: "待售",
        name: "新投·润华 | 森林云墅",
        area: "红旗区",
        areaRange: "31.06-141.31m²",
        company: "河南新乡市xxxx有限公司",
        price: 5876,
        type: "住宅",
        decoration: "精装"
      },
      {
        imgUrl: "https://img.js.design/assets/img/67dc24d3e2d88ad539013782.png#c3c445d64cecce20c1a0265e7a08d468", 
        status: "在售",
        name: "新投·润华 | 森林云墅",
        area: "红旗区",
        areaRange: "31.06-141.31m²",
        company: "河南新乡市xxxx有限公司",
        price: 5876,
        type: "办公",
        decoration: "简装"
      }
    ]
  },

  handleNavClick(e) {
    const index = Number(e.currentTarget.dataset.index)
    this.setData({ activeIndex: index })
  },
  onFilterTap(e) {
    const id = e.currentTarget.dataset.id;
    // console.log(e);
    const newList = this.data.filterList.map(item => {
      const isActive = item.id === id && !item.active;
      return {
        ...item,
        iconClass: isActive ? 'icon-xiangshang1 active' : 'icon-xiangxia1',
        active: isActive
      };
    });
    
    this.setData({
      filterList: newList,
      activeIndex: id,
      isExpanded: newList.some(item => item.active) 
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
      title: '房源超市',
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