// pages/house/house.js
const imageCdn = 'https://tdesign.gtimg.com/mobile/demos';
const swiperList = [
  `${imageCdn}/swiper1.png`,
  `${imageCdn}/swiper2.png`,
  `${imageCdn}/swiper1.png`,
  `${imageCdn}/swiper2.png`,
  `${imageCdn}/swiper1.png`,
];
// 筛选
import ActionSheet, { ActionSheetTheme } from 'tdesign-miniprogram/action-sheet/index';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //详细信息
    xiangxi:[
        { label: "单价", value: "12901/m²" },
        { label: "类型", value: "住宅" },
        { label: "装修", value: "精装修" },
        { label: "小区", value: "润华森林别墅" },
        { label: "区域", value: "红旗区" },
        { label: "层高", value: "2.8m" },
        { label: "层数", value: "12层" },
    ],


    // 楼盘
    loupan_details: [
        {
            label: "开发商",
            value: "某某房地产开发公司"
        },
        {
            label: "备案均价",
            value: "30000元/㎡"
        },
        {
            label: "层数",
            value: "30层"
        },
        {
            label: "项目位置",
            value: "某市某区某路123号"
        },
        {
            label: "发证日期",
            value: "2025-01-01"
        },
        {
            label: "发证机关",
            value: "某市住房和城乡建设局"
        },
        {
            label: "销售对象",
            value: "个人"
        },
        {
            label: "宗地代码",
            value: "123456789"
        },
        {
            label: "房地产证号",
            value: "京房权证字第123456号"
        },
        {
            label: "土地出让合同",
            value: "合同编号：987654321"
        },
        {
            label: "批准面积",
            value: "10000㎡"
        },
        {
            label: "批准预售面积",
            value: "8000㎡"
        },
        {
            label: "批准预售栋数",
            value: "5栋"
        },
        {
            label: "企业网站",
            value: "http://www.example.com"
        },
        {
            label: "开发企业资质证书号",
            value: "资质证字第654321号"
        },
        {
            label: "备注",
            value: "无"
        }
    ],
    currentIndex: 0,
    tabs: [
        { name: "楼盘表", span: 4 },
        { name: "销售企业信息", span: 7 },
        { name: "项目动态", span: 5 },
        { name: "证书信息", span: 5 },
        { name: "户型图", span: 3 }
      ],
    //   项目动态
    current: 3,
    beian: [
        { label: "备案证号", value: "" },
        { label: "备案日期", value: "" },
        { label: "备案套数", value: "" },
        { label: "备案栋数", value: "" },
        { label: "住宅备案均价", value: "" },
        { label: "销售状态", value: "" },
        { label: "建筑面积", value: "" },
        { label: "售楼地址", value: "新乡市红旗区共妹子华南打到" },
        { label: "售楼电话", value: "" }
      ],
    //   户型图
    current: 0, 
    
    swiperList: [
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' },
      { image: 'https://tse1-mm.cn.bing.net/th/id/OIP-C.lNpiATU3Oe6JQm15QutpFQHaE7?w=273&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7' }
    ],
    huxing_tabs:[
        { label: '全部(5)' },
      { label: '二居(5)' },
      { label: '三居(5)' }
    ],
    huxingTagIndex: 0,
    currentImageIndex: -1,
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
//   项目动态
// onFirstChange(e) {
//       this.setData({ first: e.detail.current });
//     },
//     onSecondChange(e) {
//       this.setData({ second: e.detail.current });
//     },
//     onThirdChange(e) {
//       this.setData({ third: e.detail.current });
//     },

// 户型图
onChange(e) {
    console.log('Current Swiper Index:', e.detail.current);
    this.setData({
      current: e.detail.current
    });
  },
  onTagClick(e) {
    const index = e.currentTarget.dataset.index; 
    this.setData({
      huxingTagIndex: index
    });
  },
  onImageClick(e) {
      const index = e.currentTarget.dataset.index;
      this.setData({
        currentImageIndex: index
      })
  },
//   筛选类型
typeAction() {
    ActionSheet.show({
      theme: ActionSheetTheme.List,
      selector: '#t-action-sheet',
      context: this,
      items: [
        {
          label: '住宅',
        },
        {
          label: '办公',
        },
        {
          label: '商业',
        },
        
      ],
    });
  },
// 筛选面积
areaAction() {
    ActionSheet.show({
      theme: ActionSheetTheme.List,
      selector: '#t-action-sheet',
      context: this,
      items: [
        {
          label: '90m²以下',
        },
        {
          label: '90-120m²',
        },
        {
          label: '120-140m²',
        },
        {
            label: '140m²以上'
        }
      ],
    });
  },
  handleSelected(e) {
    console.log(e.detail.selected.label);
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