// pages/twohand/twohand.js
import { Toast } from 'tdesign-miniprogram';
import { request } from "../../request/index.js"


Page({

    /**
     * 页面的初始数据
     */
    data: {
        // 上方轮播图
        current: 0,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',
        navigation: { type: 'fraction' },
        
        
    
        // 存储二手房信息
        TwoHandInfo: {},
        TwoHandImage:[],
        headImg: '',
        // 图片预览
        visible: false,
        showIndex: false,
        closeBtn: false,
        deleteBtn: false,
        houseTypeImages: [
            'https://tdesign.gtimg.com/mobile/demos/swiper1.png',
                'https://tdesign.gtimg.com/mobile/demos/swiper2.png',
        ],
    },
    // 获取二手房信息
    async getTwoInfo(){
        try {
            const res = await request({
                url: `/res/houseshinfo/getPersonalById/${this.house_id}`,
                method: 'GET'
            })
            console.log(res);
            this.setData({
                TwoHandInfo: res.data.data,
                TwoHandImage: res.data.data.previewImg || [],
                headImg: res.data.data.broker.photoUrl,
                houseTypeImages: res.data.data.typeImg || []
            })
        } catch (error) {
            console.log(error);
        }
    },
    // 来源信息处理
    getSource(source){
        const types = {
            0:'个人房源',
            1:'经纪房源',
            2:'公司房源'
        }
        return types[source] || '未知房源'
    },
    getSourceColor(source){
        const types = {
            0:'#fcc629',
            1:'#F14455',
            2:'#43e677'
        }
        return types[source] || '#DDDDDD'
    },
    // 处理用途
    getPurposes(purposes){
        const types = {
            0:'住宅',
            1:'办公',
            2:'商业'
        }
        return types[purposes] || '未知'
    },
    // 图片预览
    onClick() {
        this.setData({
            
            showIndex: true,
            visible: true,
        });
    },
    onChange(e) {
        const { index } = e.detail;

        console.log('change', index);
    },

    onDelete(e) {
        const { index } = e.detail;

        Toast({
            context: this,
            selector: '#t-toast',
            message: `删除第${index + 1}个`,
        });
    },

    onClose(e) {
        const { trigger } = e.detail;
        console.log(trigger);
        this.setData({
            visible: false,
        });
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
        this.getTwoInfo()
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