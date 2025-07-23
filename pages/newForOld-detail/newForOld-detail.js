// pages/newForOld-detail/newForOld-detail.js
import { request } from '../../request/index.js'
import { Toast } from 'tdesign-miniprogram';


Page({

    /**
     * 页面的初始数据
     */
    data: {
    
        currentIndex: 0,
        // 存储租赁信息
        leaseInfo: {},
        leaseimages: [],
        headImg: '',
        agency:{},
        broker:{},
        // 户型信息
        houseTypeInfo: {},
        houseTypeImages: [],
        roomtype: '',
        
    },
    //   获取租赁信息
    async getLeaseInfo() {
        try {
            const res = await request({
                url: `/res/exchangenew/getById/${this.house_id}`,
                method: 'GET'
            })
            this.setData({
                leaseInfo: res.data.data,
                agency: res.data.data?.agency,
                broker: res.data.data?.broker,
                leaseimages: res.data.data?.imgs || [],
                headImg: res.data.data.broker?.photoUrl,
                houserhfacility: res.data.data?.facilityImg || []
            })
        } catch (error) {
            console.log(error);
        }
    },
   

    getManner(manner) {
        const type = {
            0: '整租',
            1: '合租'
        }
        return type[manner] || '未知'
    },

    // 图片预览
    onPreviewImage() {
        const { leaseInfo } = this.data;
        if (leaseInfo && leaseInfo.typeImg) {
          wx.previewImage({
            current: leaseInfo.typeImg, // 当前显示图片的链接
            urls: [leaseInfo.typeImg]   // 需要预览的图片链接列表
          });
        }
      },
    //   tab
    selectItem: function (e) {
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
        this.house_id = options.house_id || ""
        this.getLeaseInfo()
        // this.getImage()
        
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