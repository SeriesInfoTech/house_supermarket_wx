// pages/houseNotSold/houseNotSold.js
import request from '../../utils/request.js'
Page({
  isExpanded:false,
  /**
   * 页面的初始数据
   */
  data: {
    activeIndex: 0,
    activeFilter: null,
    selectedAreaTitle: '',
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
    houseDate:{
      id:0,
      projectName: "",
      area: "",
      minSpace:'',
      maxSpace:'',
      minMoney:'',
      maxMoney:'',
      buildingType:"",
      decorationStandard:"",
      orderBy:""
    },
    houses: [
      // {
      //   id:"1",
      //   imgUrl: "https://img.js.design/assets/img/67dc24d3e2d88ad539013782.png#c3c445d64cecce20c1a0265e7a08d468",
      //   status: "待售",
      //   projectName: "新投·润华 | 森林云墅",
      //   area: "红旗区",
      //   areaRange: "31.06-141.31m²",
      //   developer: "河南新乡市xxxx有限公司",
      //   recordedPrice:45000.00,
      //   minSpace: 89.00,
      //   maxSpace:120.00,
      //   buildingType: "住宅",
      //   decorationStandard: "精装"
      // },
     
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

  // 加载房源数据
   async loadHouseData() {
    try {
      const res = await request('/poappresale/searchProject/1/5', this.data.houseDate, 'GET');
      // console.log(res.data.list);
      this.setData({
        houses: res.data.list || []  
      });
    } catch (error) {
      console.error('获取房源数据失败:', error)
      wx.showToast({
        title: '数据加载失败',
        icon: 'none'
      })
    } 
  },

  onAreaChange(e){
    const {area,minSpace,maxSpace,minMoney,maxMoney,buildingType,decorationStandard} = e.detail
    // console.log(e.detail);
    this.setData({
      'houseDate.area': area || this.data.houseDate.area,
      'houseDate.minSpace': minSpace || this.data.houseDate.minSpace,
      'houseDate.maxSpace': maxSpace || this.data.houseDate.maxSpace,
      'houseDate.minMoney': minMoney || this.data.houseDate.minMoney,
      'houseDate.maxMoney': maxMoney || this.data.houseDate.maxMoney,
      'houseDate.buildingType': buildingType || this.data.houseDate.buildingType,
      'houseDate.decorationStandard': decorationStandard || this.data.houseDate.decorationStandard,
    },() =>{
      // console.log(this.data.houseDate);
      this.loadHouseData()
    })
    
  },
// 输入框变化时的处理函数
  onProjectNameInput(e) {
    this.setData({
      "houseDate.projectName": e.detail.value 
    });
    console.log('当前projectName:', this.data.houseDate.projectName); 
    // if (!this.data.houseDate.projectName.trim()) {
    //   wx.showToast({ title: '请输入搜索内容', icon: 'none' });
    //   return;
    // }
    this.loadHouseData()
  },

  // 状态转换
  _getStatusText(statusCode) {
    const statusMap = {
      1: '待售',
      2: '在售',
      3: '已售',
      4: '停售'
    }
    return statusMap[statusCode] || '未知状态'
  },

  // 类型转换
  _getTypeText(typeCode) {
    const typeMap = {
      1: '住宅',
      2: '公寓',
      3: '别墅',
      4: '商铺'
    }
    return typeMap[typeCode] || '其他'
  },

  // 装修类型转换
  _getDecorationText(decorationCode) {
    const decorationMap = {
      1: '毛坯',
      2: '简装',
      3: '精装',
      4: '豪装'
    }
    return decorationMap[decorationCode] || '未知'
  },

  // 上拉加载更多
  onReachBottom() {
    if (this.data.houses.length >= this.data.total) return
    
    this.setData({
      pageParams: {
        ...this.data.pageParams,
        page: this.data.pageParams.page + 1
      }
    })
    this.loadHouseData()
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
    console.log(111);
    this.loadHouseData()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    wx.setNavigationBarTitle({
      title: '商品房',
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