// pages/secondHouse/secondHouse.js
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
      { id: 2, title: '面积', iconClass: 'icon-xiangxia1' },
      { id: 3, title: '价格', iconClass: 'icon-xiangxia1' },
      { id: 4, title: '类型', iconClass: 'icon-xiangxia1' },
      { id: 5, title: '户型', iconClass: 'icon-xiangxia1' }
    ],
    
    navList: [
      { id: 1, name: '区域' },
      { id: 2, name: '面积' },
      { id: 3, name: '价格' },
      { id: 4, name: '类型' },
      { id: 5, name: '户型' },
    ],
    houseDate:{
      page:'1',
      limit:'100',
      plot: "",
      area: "",
      minSpace:'',
      maxSpace:'',
      minMoney:'',
      maxMoney:'',
      purposes:"",
      roomNum:"",
      source:"",
      orderBy:""
    },
    houses: [
      
    ],
    purposeMap: {
      0: '住宅',
      1: '办公',
      2:'商业'
    },
    favoriteImages: {
      collected: 'https://minio.hnssyin.cn/res/20260512/2bb58d6b5a3a4cf1a4460d1765646465.png',
      uncollected: 'https://minio.hnssyin.cn/res/20260512/bac3f6a655494ad9bfd4d284e759189e.png'
    },
    favoriteMap: {},
    userId: null,
    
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
    const res = await request('/res/houseshinfo/page', this.data.houseDate, 'GET');
    console.log(this.data.houseDate);
    console.log(res.data.list);
    this.setData({
      houses: res.data.list || []  
    });
    console.log(this.data.houses);
    this.checkFavorites();
  } catch (error) {
    console.error('获取房源数据失败:', error)
    wx.showToast({
      title: '数据加载失败',
      icon: 'none'
    })
  } 
},

checkFavorites() {
  const houses = this.data.houses;
  const favoriteMap = {};
  houses.forEach(item => {
    this.checkFavoriteStatus(item.id, (isFavorite) => {
      favoriteMap[item.id] = isFavorite;
      this.setData({ favoriteMap });
    });
  });
},

checkFavoriteStatus(houseId, callback) {
  request({
    url: '/sys/favorite/isFavorite',
    method: 'GET',
    data: {
      projectId: houseId,
      projectType: 2
    }
  }).then(res => {
    if (res.data.code === 0) {
      callback(res.data.data);
    } else {
      callback(false);
    }
  }).catch(() => {
    callback(false);
  });
},

toggleFavorite(e) {
  const houseId = e.currentTarget.dataset.id;
  const isFavorite = this.data.favoriteMap[houseId];
  
  if (isFavorite) {
    this.removeFavorite(houseId);
  } else {
    this.addFavorite(houseId);
  }
},

addFavorite(houseId) {
  request({
    url: '/sys/favorite/add',
    method: 'PUT',
    data: {
      projectId: houseId,
      projectType: 2,
      userId: this.data.userId || 0
    }
  }).then(res => {
    if (res.data.code === 0) {
      wx.showToast({ title: '收藏成功', icon: 'success' });
      const favoriteMap = { ...this.data.favoriteMap };
      favoriteMap[houseId] = true;
      this.setData({ favoriteMap });
    } else {
      wx.showToast({ title: res.data.msg || '收藏失败', icon: 'none' });
    }
  }).catch(() => {
    wx.showToast({ title: '收藏失败', icon: 'none' });
  });
},

removeFavorite(houseId) {
  request({
    url: '/sys/favorite/delete',
    method: 'PUT',
    data: {
      projectIds: [houseId],
      projectType: 2
    }
  }).then(res => {
    if (res.data.code === 0) {
      wx.showToast({ title: '已取消收藏', icon: 'success' });
      const favoriteMap = { ...this.data.favoriteMap };
      favoriteMap[houseId] = false;
      this.setData({ favoriteMap });
    } else {
      wx.showToast({ title: res.data.msg || '取消失败', icon: 'none' });
    }
  }).catch(() => {
    wx.showToast({ title: '取消失败', icon: 'none' });
  });
},

onAreaChange(e){
  const {area,minSpace,maxSpace,minMoney,maxMoney,buildingType,type} = e.detail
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
  // console.log('当前projectName:', this.data.houseDate.projectName); 
  // if (!this.data.houseDate.projectName.trim()) {
  //   wx.showToast({ title: '请输入搜索内容', icon: 'none' });
  //   return;
  // }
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
      title: '二手房',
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