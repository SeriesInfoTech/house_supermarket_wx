// pages/houseMarket/houseMarket.js
import request from '../../utils/request.js'
Page({
  isExpanded: false,
  /**
   * 页面的初始数据
   */
  data: {
    tabActive: 'new',
    tabs: [
      { value: 'new', label: '新房' },
      { value: 'commercial', label: '商品房' }
    ],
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
    houseDate: {
      id: 0,
      projectName: '',
      area: '',
      minSpace: '',
      maxSpace: '',
      minMoney: '',
      maxMoney: '',
      buildingType: '',
      decorationStandard: '',
      orderBy: ''
    },
    houses: [],
    total: 0,
    pageParams: {
      page: 1,
      size: 10
    }
  },

  handleNavClick(e) {
    const index = Number(e.currentTarget.dataset.index)
    this.setData({ activeIndex: index })
  },
  onFilterTap(e) {
    const id = e.currentTarget.dataset.id;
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

  // 加载房源数据
  async loadHouseData() {
    try {
      const { tabActive, houseDate, pageParams } = this.data;
      let url = '';
      let method = 'GET';
      let params = { ...houseDate,exchangeStatus:1 };
      if (tabActive === 'new') {
        url = `/res/exchangenew/page`;
        method = 'GET';
        params.pageNum = pageParams.page;
        params.pageSize = pageParams.size;
      } else {
        url = `/res/poaponsale/searchProject/${pageParams.page}/${pageParams.size}`;
        method = 'GET';
      }
      const res = await request(url, params, method);
      let houses = [];
      let total = 0;
      if (tabActive === 'new') {
        houses = res.data ? res.data.list : [];
        total = res.data ? res.data.total : 0;
      } else {
        houses = res.data ? res.data.list : [];
        total = res.data ? res.data.total : 0;
      }
      // 标签处理
      houses = houses.map(house => ({
        ...house,
        labelArr: house.label ? house.label.split(',').map(item => item.trim()) : []
      }));
      this.setData({
        houses: houses || [],
        total: total || 0
      });
    } catch (error) {
      console.error('获取房源数据失败:', error)
      wx.showToast({
        title: '数据加载失败',
        icon: 'none'
      })
    }
  },

  onAreaChange(e) {
    const { area, minSpace, maxSpace, minMoney, maxMoney, buildingType, decorationStandard } = e.detail
    this.setData({
      'houseDate.area': area || '',
      'houseDate.minSpace': minSpace || '',
      'houseDate.maxSpace': maxSpace || '',
      'houseDate.minMoney': minMoney || '',
      'houseDate.maxMoney': maxMoney || '',
      'houseDate.buildingType': buildingType || '',
      'houseDate.decorationStandard': decorationStandard || '',
    }, () => {
      this.loadHouseData()
    })
  },

  // 输入框变化时的处理函数
  onProjectNameInput(e) {
    this.setData({
      'houseDate.projectName': e.detail.value
    });
    this.loadHouseData()
  },

  handleTabChange(e) {
    this.setData({
      tabActive: e.detail.value,
      pageParams: { page: 1, size: 10 },
      houses: []
    }, () => {
      this.loadHouseData();
    });
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.data.houses.length >= this.data.total) return
    this.setData({
      pageParams: {
        ...this.data.pageParams,
        page: this.data.pageParams.page + 1
      }
    }, () => {
      this.loadHouseData()
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      pageParams: {
        page: 1,
        size: 10
      }
    })
    this.loadHouseData().finally(() => {
      wx.stopPullDownRefresh()
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadHouseData()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    wx.setNavigationBarTitle({
      title: '以旧换新',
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