// pages/houseRent/houseRent.js
import request from '../../utils/request.js'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    statusConfig: {
      '个人': { bg: '#e6f3ff', color: '#1890ff', border: '#91caff' },
      '经纪': { bg: '#f9f0ff', color: '#722ed1', border: '#d3adf7' },
      '公司': { bg: '#fff1f0', color: '#f5222d', border: '#ffa39e' },
      'default': { bg: '#f5f5f5', color: '#666', border: '#d9d9d9' }
    },
    activeIndex: 1,
    activeFilter: null,
    filterList: [
      { id: 1, title: '区域', iconClass: 'icon-xiangxia1' },
      { id: 2, title: '户型', iconClass: 'icon-xiangxia1' },
      { id: 3, title: '方式', iconClass: 'icon-xiangxia1' },
      { id: 4, title: '价格', iconClass: 'icon-xiangxia1' },
      { id: 5, title: '类型', iconClass: 'icon-xiangxia1' }
    ],
    
    navList: [
      { id: 1, name: '区域' },
      { id: 2, name: '户型' },
      { id: 3, name: '方式' },
      { id: 4, name: '价格' },
      { id: 5, name: '类型' },
    ],
    houseDate:{
      page:'1',
      limit:'5',
      plot: "",
      area: "",
      minSpace:'',
      maxSpace:'',
      minMoney:'',
      maxMoney:'',
      purposes:"",
      roomNum:"",
      source:"",
      orderBy:"",
      manner:''

    },
    houses: [
      

    ],
    purposeMap: {
      0: '住宅',
      1: '办公',
      2:'商业'
    },
    sourceMap: {
      0: '个人',
      1: '经纪',
      2:'公司'
    },
    mannerMap: {
      0: '整租',
      1: '合租',
    },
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
    const res = await request('/res/houserhinfo/page', this.data.houseDate, 'GET');
    console.log(this.data.houseDate);
    console.log(res.data.list);
    this.setData({
      houses: res.data.list || []  
    });
    console.log(this.data.houses);
  } catch (error) {
    console.error('获取房源数据失败:', error)
    wx.showToast({
      title: '数据加载失败',
      icon: 'none'
    })
  } 
},

onAreaChange(e){
  const {area,type, minSpace, maxSpace,way,minMoney,maxMoney,buildingType} = e.detail
  console.log(e.detail);
  // console.log(this.data.houseDate.buildingType);
  this.setData({
    'houseDate.area': area || '',
    'houseDate.minSpace': minSpace || '',
    'houseDate.maxSpace': maxSpace || '',
    'houseDate.minMoney': minMoney || '',
    'houseDate.maxMoney': maxMoney || '',
    'houseDate.purposes': buildingType || '',
    'houseDate.roomNum': type || '',
    'houseDate.manner': way || '',
  },() =>{
    console.log(this.data.houseDate);
    this.loadHouseData()
  })
  
},
// 输入框变化时的处理函数
onProjectNameInput(e) {
  this.setData({
    "houseDate.plot": e.detail.value 
  });
  
  this.loadHouseData()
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
      title: '租赁',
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