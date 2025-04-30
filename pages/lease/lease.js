// pages/house/house.js
import { Toast } from 'tdesign-miniprogram';
const imageCdn = 'https://tdesign.gtimg.com/mobile/demos';
const swiperList = [
  `${imageCdn}/swiper1.png`,
  `${imageCdn}/swiper2.png`,
  `${imageCdn}/swiper1.png`,
  `${imageCdn}/swiper2.png`,
  `${imageCdn}/swiper1.png`,
];

Page({

  /**
   * 页面的初始数据
   */
  data: {
    
    currentIndex: 0,
    tabs: [
        { name: "户型图", span: 4 },
        { name: "成交历史", span: 5 },
        { name: "经纪公司信息", span: 7 },
        { name: "经纪人信息", span: 6 },
      ],
    //   基础信息
    base_details: [
        { label: "朝向", value: "北" },
        { label: "门牌号", value: "1111" },
        { label: "出租方式", value: "整租" },
        { label: "所在楼层", value: "12层(共31层)" },
        { label: "所在小区", value: "xx小区" },
        { label: "装修标准", value: "无" },
        { label: "电费", value: "0.68元/度" },
        { label: "水费", value: "3.77元/吨" },
        { label: "发布时间", value: "2025-02-14" },
        { label: "权利人", value: "新乡市红旗区房地产开发有限公司" },
        { label: "物业费", value: "4.5元/月·平方米" },
    ],
    // 配套设施
    peitao:[
        {img: './image/床.svg', val: '床'},
    {img: './image/电视.svg', val: '电视'},
    {img: './image/设备＿热水器.svg', val: '热水器'},
    {img: './image/空调.svg', val: '空调'},
    {img: './image/洗衣机.svg', val: '洗衣机'},
    {img: './image/冰箱.svg', val: '冰箱'},
    {img: './image/厨房.svg', val: '厨房'},
    {img: './image/鞋柜.svg', val: '鞋柜'},
    {img: './image/网路通讯.svg', val: '网路'},
    {img: './image/餐桌.svg', val: '餐桌'},
    {img: './image/电梯.svg', val: '电梯'},
    {img: './image/燃气灶.svg', val: '燃气灶'},
    {img: './image/电话.svg', val: '电话'},
    {img: './image/浴缸.svg', val: '浴缸'},
    {img: './image/主材建材-卫生间-马桶.svg', val: '卫生间'},
    {img: './image/实木衣柜.svg', val: '衣柜'},
    {img: './image/阳台.svg', val: '阳台'},
    {img: './image/椅子.svg', val: '椅子'},
    {img: './image/停车位.svg', val: '停车位'},
    {img: './image/晾衣架.svg', val: '晾衣架'},
    {img: './image/沙发.svg', val: '沙发'},
    {img: './image/微波炉.svg', val: '微波炉'},
    {img: './image/书架.svg', val: '书架'},
    {img: './image/床头柜.svg', val: '床头柜'},
    {img: './image/书桌.svg', val: '书桌'}
    ],
    // 头像
    image: 'https://tdesign.gtimg.com/mobile/demos/avatar1.png',
    
    // 上方轮播图
    current: 2,
    autoplay: true,
    duration: 500,
    interval: 5000,
    paginationPosition: 'bottom-right',
    swiperList,
    navigation: { type: 'fraction' },
  },
//   tab
  selectItem: function(e) {
      this.setData({
          currentIndex: parseInt(e.currentTarget.dataset.index)
      })
      
  },
  // 分享
  showText() {
    Toast({
        context: this,
        selector: '#t-toast',
        message: '请在右上角分享',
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