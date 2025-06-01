// pages/house/house.js
import { request } from '../../request/index.js'
import { Toast } from 'tdesign-miniprogram';


Page({

    /**
     * 页面的初始数据
     */
    data: {
    
        currentIndex: 0,
       

        // 配套设施
        peitao: [
            { img: './image/床.svg', val: '床' },
            { img: './image/电视.svg', val: '电视' },
            { img: './image/设备＿热水器.svg', val: '热水器' },
            { img: './image/空调.svg', val: '空调' },
            { img: './image/洗衣机.svg', val: '洗衣机' },
            { img: './image/冰箱.svg', val: '冰箱' },
            { img: './image/厨房.svg', val: '厨房' },
            { img: './image/鞋柜.svg', val: '鞋柜' },
            { img: './image/网路通讯.svg', val: '网路' },
            { img: './image/餐桌.svg', val: '餐桌' },
            { img: './image/电梯.svg', val: '电梯' },
            { img: './image/燃气灶.svg', val: '燃气灶' },
            { img: './image/电话.svg', val: '电话' },
            { img: './image/浴缸.svg', val: '浴缸' },
            { img: './image/主材建材-卫生间-马桶.svg', val: '卫生间' },
            { img: './image/实木衣柜.svg', val: '衣柜' },
            { img: './image/阳台.svg', val: '阳台' },
            { img: './image/椅子.svg', val: '椅子' },
            { img: './image/停车位.svg', val: '停车位' },
            { img: './image/晾衣架.svg', val: '晾衣架' },
            { img: './image/沙发.svg', val: '沙发' },
            { img: './image/微波炉.svg', val: '微波炉' },
            { img: './image/书架.svg', val: '书架' },
            { img: './image/床头柜.svg', val: '床头柜' },
            { img: './image/书桌.svg', val: '书桌' }
        ],


        // 上方轮播图
        current: 0,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',

        navigation: { type: 'fraction' },

        // 存储租赁信息
        leaseInfo: {},
        leaseimages: [],
        headImg: '',
        agency:{},
        broker:{},
        // 图片预览
        visible: false,
        showIndex: false,
        closeBtn: false,
        deleteBtn: false,
        // 户型信息
        houseTypeInfo: {},
        houseTypeImages: [],
        roomtype: '',
        
        // 挂牌信息
        guapaiData:[
            {  label: '房屋类型', value:'buildingType' },
            {  label: '房屋朝向', value:'towards' },
            {  label: '装修程度', value:'decorated' },
            {  label: '房屋性质', value:'purposes' },  //
            {  label: '主体建筑性质', value:'buildingNature' },
            {  label: '主体建筑结构', value:'buildingStructure' },
            {  label: '户型', value:'type' },
            {  label: '房屋结构', value:'structure' },
            {  label: '面积', value:'totalArea' }, //
            {  label: '物业费用', value:'strataFees' }, //
            {  label: '电费', value:'electricity' }, //
            {  label: '水费', value:'water' }, //
            {  label: '权利人', value:'rightsHolder' },
            
        ]
    },

    //   设施图片
    houserhfacility: [{}],

    //   获取租赁信息
    async getLeaseInfo() {
        try {
            const res = await request({
                url: `/res/houserhinfo/getPersonalById/${this.house_id}`,
                method: 'GET'
            })
            this.setData({
                leaseInfo: res.data.data,
                agency: res.data.data?.agency,
                broker: res.data.data?.broker,
                leaseimages: res.data.data?.previewImg || [],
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

    // 获取户型图
    async getImage() {
        try {
            const res = await request({
                url: `/res/areaplottype/getTypeByRentHouseId/${this.house_id}`,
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
        this.getImage()
        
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