// pages/houseLegal/houseLegal.js
// import request from '../../utils/request.js'
import {request} from '../../request/index.js'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    activeIndex: 1,
    activeFilter: null,
    filterList: [
      { id: 1, title: '区域', iconClass: 'icon-xiangxia1' },
      { id: 2, title: '面积', iconClass: 'icon-xiangxia1' },
      { id: 3, title: '起拍价', iconClass: 'icon-xiangxia1' },
      { id: 4, title: '类型', iconClass: 'icon-xiangxia1' }
     
    ],
    
    navList: [
      { id: 1, name: '区域' },
      { id: 2, name: '面积' },
      { id: 3, name: '起拍价' },
      { id: 4, name: '类型' }
    ],
    houseDate:{
      page:'1',
      limit:'5',
      area: "",
      minSpace:'',
      maxSpace:'',
      minMoney:'',
      maxMoney:'',
      estate_name:'',
      type:"",
      roomNum:"",
      source:"",
      orderBy:"",
      address:''
    },
    houses: [
      
    ],
    typeMap: {
      0: '住宅',
      1: '办公',
      2:'商业'
    },
    auctionTypeMap: {
      1: '一拍',
      2: '二拍',
      3:'变卖'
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
// async loadHouseData() {
//   try {
//     const res = await request('/houseahinfo/page', this.data.houseDate, 'GET');
//     console.log(this.data.houseDate);
//     console.log(res.data.list);
//     this.setData({
//       houses: res.data.list || []  
//     });
//     console.log(this.data.houses);
//   } catch (error) {
//     console.error('获取房源数据失败:', error)
//     wx.showToast({
//       title: '数据加载失败',
//       icon: 'none'
//     })
//   } 
// },
async loadHouseData(){
    try {
        const res = await request({
            url:'/res/houseahinfo/page',
            data:{
                data: this.data.houseDate
            }
        })
        console.log(res.data.data);
        this.setData({
                   houses: res.data?.data?.list || []  
                 });
        console.log(res);
    } catch (error) {
        console.log(error);
    }
},

onAreaChange(e){
  const {area,minSpace,maxSpace,minMoney,maxMoney,buildingType,type} = e.detail
  console.log(e.detail);
  // console.log(this.data.houseDate.buildingType);
  this.setData({
    'houseDate.address': area || '',
    'houseDate.minSpace': minSpace || '',
    'houseDate.maxSpace': maxSpace || '',
    'houseDate.minMoney': minMoney || '',
    'houseDate.maxMoney': maxMoney || '',
    'houseDate.type': buildingType || '',
    'houseDate.roomNum': type || '',
  },() =>{
    console.log(this.data.houseDate);
    this.loadHouseData()
  })
  
},
// 输入框变化时的处理函数
onProjectNameInput(e) {
  this.setData({
    "houseDate.estate_name": e.detail.value 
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
      title: '法拍房',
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