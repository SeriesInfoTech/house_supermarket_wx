// pages/houseTrue/houseTrue.js
import { request } from "../../request/index";
import Notify from '@vant/weapp/notify/notify';
Page({

  data: {
    showResult: false,
    verifyCode: '',
    verifyInfo: {},
    dataList: [
        {label: '房源核验码：', value:'verifyCode'},
        {label: '小区名称：', value:'communityName'},
        {label: '楼栋号：', value:'buildingNo'},
        {label: '单元号：', value:'unitNo'},
        {label: '房间号：', value:'roomNo'},
        {label: '房屋坐落：', value:'location'}
    ]
  },
  handleQuery(){
      if (!this.data.verifyCode) {
        Notify({ type: 'danger', message: '请输入房源检验码' });
        return;
      }
      this.getVerifyInfo()
  },
  async getVerifyInfo(){
      try {
          const res = await request({
              url: `/res/housenhverify/getByVerifyCode/${this.data.verifyCode}`,
              method: 'GET'
          })
          this.setData({
              verifyInfo: res.data || {},
              showResult: !!res.data
          })
          if (res.data) {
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
        verifyCode: e.detail.value
    });
  },

  onLoad(options) {
    
  },

  onReady() {
    wx.setNavigationBarTitle({
      title: '房源验真',
    })
  },

  onShow() {

  },

  onHide() {

  },

  onUnload() {

  },

  onPullDownRefresh() {

  },

  onReachBottom() {

  },

  onShareAppMessage() {

  }
})
