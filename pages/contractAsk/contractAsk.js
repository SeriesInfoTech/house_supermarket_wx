// pages/contractAsk/contractAsk.js
import { request } from "../../request/index";
import Notify from '@vant/weapp/notify/notify';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    pid:0,
    contractNumber:'',
    contractInfo:{},
    dataList:[
        {label: '合同编号：', value:'contractId'},
        {label: '公司名称：', value:'sellers'},
        {label: '注册地址：', value:'registeredAddress'},
        {label: '注册编号：', value:'registrationNum'},
        {label: '资格证书编号：', value:'qualificationNum'},
        {label: '法定代表人：', value:'legalRepresent'},
        {label: '联系电话：', value:'representPhone'},
        {label: '买受人：', value:'buyers'},
        {label: '身份证号：', value:'buyerIdCard'},
        {label: '联系电话：', value:'buyerPhone'},
        {label: '坐落位置：', value:'location'},
        {label: '合同状态：', value:'status'},
        
    ],
    previewImages: [
      'https://minio.hnssyin.cn/res/20260509/ee0b0f9a9d0f4d1899ddb35a8bbee3d1.jpg',
      'https://minio.hnssyin.cn/res/20260509/361a32d06a4d4b17980fb4aef921f8ee.png'
    ]
  },
  handleQuery(){
      if (!this.data.contractNumber) {
        Notify({ type: 'danger', message: '请输入编号' });
        return;
      }
      this.getContractInfo()
  },
  async getContractInfo(){
      try {
          const res = await request({
            url: `/res/housenhcontract/getByContractId/${this.data.contractNumber}`,
            method: 'GET'
          })
          this.setData({
              contractInfo: res.data || {},
              pid: res.data.id || 0
          })
          if (res.data.id) {
            Notify({ type: 'success', message: '查询成功' });
          } else {
            Notify({ type: 'warning', message: '查询失败,请确认编号是否正确' });
          }
      } catch (error) {
          console.log(error);
      }
  },
  onInputChange(e) {
    this.setData({
        contractNumber: e.detail.value
    });
  },
  previewImage(e) {
    const url = e.currentTarget.dataset.url;
    wx.previewImage({
      urls: this.data.previewImages,
      current: url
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
      title: '合同查询',
    })
    wx.setNavigationBarColor({
      frontColor:'rgba(85, 85, 85, 1)',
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