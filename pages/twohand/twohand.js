// pages/twohand/twohand.js
import { Toast } from 'tdesign-miniprogram';
import { baseUrl, request } from "../../request/index";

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
        TwoHandImage: [],
        headImg: '',
        // 图片预览
        visible: false,
        showIndex: false,
        closeBtn: false,
        deleteBtn: false,
        // 户型信息
        houseTypeInfo: {},
        houseTypeImages: [],
        roomtype: '',
        // 二维码
        qrCodeImage: '',
        // 经纪人信息
        getBrokerAndAgencyById: '',
        // 收藏功能
        favoriteImages: {
            collected: 'https://minio.hnssyin.cn/res/20260512/2bb58d6b5a3a4cf1a4460d1765646465.png',
            uncollected: 'https://minio.hnssyin.cn/res/20260512/bac3f6a655494ad9bfd4d284e759189e.png'
        },
        isFavorite: false,
        userId: null
    },

    // 获取二手房信息
    async getTwoInfo() {
        try {
            const res = await request({
                url: `/res/houseshinfo/${this.house_id}`,
                method: 'GET'
            })

            const data = res.data.data || {};
            console.log('二手房详情:', data);
            console.log('户型图列表 typeImg:', data.typeImg);

            this.setData({
                TwoHandInfo: data,
                TwoHandImage: data.previewImg || [],
                houseTypeImages: data.typeImg || [],
                houseTypeInfo: {},
                roomtype: data.type || ''
            })
        } catch (error) {
            console.log(error);
            this.setData({
                TwoHandInfo: {}
            });
        }
    },

    // 获取户型图
    async getImage() {
        try {
            const res = await request({
                url: `/res/areaplottype/getTypeBySecondHouseId/${this.house_id}`,
                method: 'GET'
            })
            console.log('户型图接口返回数据:', res.data);

            const dataList = res.data.data;
            // 处理图片URL，确保包含完整路径
            const imageList = dataList.urls?.map(item =>
                item.url.startsWith('http') ?
                    item.url :
                    `http://47.115.216.167:18080${item.url}`
            );

            console.log('处理后的图片URL列表:', imageList);

            const roomtype = `${dataList.roomNum || '-'}室${dataList.hallNum || '-'}厅${dataList.kitchenNum || '-'}厨${dataList.bathroomNum || '-'}卫`;
            this.setData({
                houseTypeImages: imageList || [],
                houseTypeInfo: dataList,
                roomtype
            }, () => {
                console.log('户型图数据设置完成:', this.data.houseTypeImages);
            });
        } catch (error) {
            console.error('获取户型图失败:', error);
        }
    },

    //获取经济人信息的方法
    async getEnterpriseInfo() {
        try {
            const res = await request({
                url: `/res/houseshinfo/getBrokerAndAgencyById/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    getBrokerAndAgencyById: res.data.data
                });
            }
        } catch (error) {
            console.log('获取企业信息失败:', error);
        }
    },

    // 获取二维码的方法
    async getQrCode() {
        try {
            // 构造二维码图片的URL
            const qrCodeUrl = `${baseUrl}/res/sema/code/generate/2/${this.house_id}`;

            // 使用setData更新页面数据
            this.setData({
                qrCodeImage: qrCodeUrl
            });

            console.log('二维码URL:', qrCodeUrl);
        } catch (error) {
            console.log('获取二维码失败:', error);
        }
    },

    // 图片预览
    onClick() {
        if (this.data.houseTypeImages.length > 0) {
            this.setData({
                showIndex: true,
                visible: true,
                currentPreviewIndex: this.data.current
            });
        }
    },

    onChange(e) {
        const { index } = e.detail;
        this.setData({
            current: index,
            currentPreviewIndex: index
        });
        console.log('轮播图切换:', index);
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

    checkFavoriteStatus() {
        request({
            url: '/sys/favorite/isFavorite',
            method: 'GET',
            data: {
                projectId: this.house_id,
                projectType: 2
            }
        }).then(res => {
            if (res.data.code === 0) {
                this.setData({ isFavorite: res.data.data });
            }
        }).catch(() => { });
    },

    toggleFavorite() {
        if (this.data.isFavorite) {
            this.removeFavorite();
        } else {
            this.addFavorite();
        }
    },

    addFavorite() {
        request({
            url: '/sys/favorite/add',
            method: 'PUT',
            data: {
                projectId: this.house_id,
                projectType: 2,
                userId: this.data.userId || 0
            }
        }).then(res => {
            if (res.data.code === 0) {
                wx.showToast({ title: '收藏成功', icon: 'success' });
                this.setData({ isFavorite: true });
            } else {
                wx.showToast({ title: res.data.msg || '收藏失败', icon: 'none' });
            }
        }).catch(() => {
            wx.showToast({ title: '收藏失败', icon: 'none' });
        });
    },

    removeFavorite() {
        request({
            url: '/sys/favorite/delete',
            method: 'PUT',
            data: {
                projectIds: [this.house_id],
                projectType: 2
            }
        }).then(res => {
            if (res.data.code === 0) {
                wx.showToast({ title: '已取消收藏', icon: 'success' });
                this.setData({ isFavorite: false });
            } else {
                wx.showToast({ title: res.data.msg || '取消失败', icon: 'none' });
            }
        }).catch(() => {
            wx.showToast({ title: '取消失败', icon: 'none' });
        });
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        this.house_id = options.house_id || ""
        this.getTwoInfo()
        this.getQrCode()
        this.getEnterpriseInfo()
        this.checkFavoriteStatus()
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