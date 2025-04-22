// pages/twohand/twohand.js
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
        // 上方轮播图
        current: 2,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',
        swiperList,
        navigation: { type: 'fraction' },
        // 头像
        image: 'https://tdesign.gtimg.com/mobile/demos/avatar1.png',
        // 基础信息
        base_details: [
            { label: "均价", value: "8901/m²" },
            { label: "朝向", value: "南北" },
            { label: "类型", value: "住宅" },
            { label: "装修", value: "精装修" },
            { label: "层高", value: "2.8m" },
            { label: "层数", value: "12层" },
            { label: "小区", value: "润华森林别墅" },
            { label: "套内面积", value: "无" },
            { label: "房屋用途", value: "xx、xxx、xxxx" },
            { label: "挂牌日期", value: "2023-05-26" },
        ],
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