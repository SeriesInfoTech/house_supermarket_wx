// pages/house/house.js
import { Toast } from 'tdesign-miniprogram';
import { request } from "../../request/index.js"
import regeneratorRuntime from "../../lib/runtime/runtime"



Page({

    /**
     * 页面的初始数据
     */
    data: {
        //  获取数据的id
        house_id: '',
        // 获取的全部信息
        houseInfo: {},
        // 商品是否被收藏
        isCollect: true,
        // 拍卖类型
        auctionType: 0,

        JCdetails: {},
        // 热线
        hotLine: "",
        // 发布机构
        houseAhInstitutionEntity: {},
        currentIndex: 0,
        tabs: [
            { name: "拍品介绍", span: 6 },
            { name: "竞拍公告", span: 6 },
            { name: "竞拍须知", span: 6 },
            { name: "费用说明", span: 6 }
        ],
        //   竞拍流程
        jingpai: [
            { tit: "指导参拍", xuhao: 1 },
            { tit: "拍卖平台竞拍报名", xuhao: 2 },
            { tit: "拍卖平台缴纳保障金", xuhao: 3 },
            { tit: "拍卖平台出价竞拍", xuhao: 4 },
            { tit: "支付交割", xuhao: 5 },

        ],
        // 拍品介绍
        jieshao: [
            { label: "类型", value: "精装修" },
            { label: "装修", value: "精装修" },
            { label: "层数", value: "精装修" },
            { label: "层高", value: "精装修" },
            { label: "建成时间", value: "精装修" },
            { label: "物业收费", value: "精装修" },
            { label: "停车费", value: "精装修" },

            { label: "产权年限", value: "精装修" },
            { label: "物业类型", value: "精装修" },
            { label: "停车位", value: "精装修" },
        ],
        fangyuan: [
            { label: "法院执行裁决型书", value: "（2024）桂010x执180x号" },
            { label: "房屋产证权", value: "桂（2020）南宁市不动产权第0128712号" },
            { label: "所有人", value: "锁定vs" },
            { label: "租赁情况", value: "无" },
            { label: "租赁情况", value: "无" },
        ],
        // 竞拍公告
        noticeUrl: '',
        // 费用说明
        fee: [
            { label: "税费标准", value: "taxStandard" },
            { label: "服务费标准", value: "serverStandard" },
            { label: "其他费用", value: "otherStandard" },
        ],
        Fdetails: {},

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
        huxing_tabs: [
            { label: '全部(5)' },
            { label: '二居(5)' },
            { label: '三居(5)' }
        ],
        huxingTagIndex: 0,
        currentImageIndex: -1,
        // 上方轮播图
        current: 0,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',
        navigation: { type: 'fraction' },


        // 法拍房信息
        ForensicInfo: {},
        ForensicHouseInfo: {},
        houseImages: [],
        // 房屋信息字段配置
        proInfo: [
            { label: '建成年份：', value: 'buildYear' },
            { label: '产权年限：', value: 'propertyYears' },
            { label: '房屋类型：', value: 'type' },
            { label: '户型：', value: 'houseType' },
            { label: '面积：', value: 'area' },
            { label: '装修：', value: 'decorationStatus' },
            { label: '物业收费：', value: 'propertyCharges' },
            { label: '层数：', value: 'floors' },
            { label: '层高：', value: 'floorHeight' },
            { label: '电梯：', value: 'hasElevator' },
            { label: '停车位：', value: 'hasParking' },
            { label: '车位地址：', value: 'parkAddress' },
            { label: '车位费：', value: 'parkFees' },
        ],
        // 房源信息字段配置
        proInfo_house: [
            { label: '房源核验唯一编号：', value: 'verificationNum' },
            { label: '法院执行裁定书号：', value: 'propertyCode' },
            { label: '房屋产权证号：', value: 'cardNum' },
            { label: '产权所有人：', value: 'personName' },
            { label: '租赁情况：', value: 'leaseStatus' },
            { label: '是否腾空：', value: 'isEmptied' },
            { label: '价格：', value: 'money' },
            { label: '区域：', value: 'address' },
            { label: '项目名称：', value: 'projectName' },
            { label: '楼盘名称：', value: 'estateName' },
            { label: '房源描述：', value: 'description' }
        ],
        // 公告和须知，公告是第一张图片，须知是第二张
        ahImages: []

    },
    // 获取法拍房基本信息
    async getForensicInfo() {
        try {
            const res = await request({
                url: `/res/houseahinfo/${this.house_id}`,
                method: 'GET'
            })
           
            this.setData({
                ForensicInfo: res.data.data,
                houseImages: res.data.data?.houseImages || [],
                ahImages: res.data.data?.ahImages || []
            })

           
        } catch (error) {
            console.log(error);
        }
    },
    // 获取法拍房tab信息
    async getForensicUnderInfo() {
        try {
            const res = await request({
                url: `/res/houseahinfo/getHouse/${this.house_id}`,
                method: 'GET'
            })
            this.setData({
                ForensicHouseInfo: res.data.data
            })
        } catch (error) {
            console.log(error);
        }
    },

    // 获取户型图
    async getImage() {
        try {
            const res = await request({
                url: `/res/areaplottype/getTypeByAhId/${this.house_id}`,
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
    //   收藏
    shoucang() {
        this.setData({
            isCollect: isCollect ? false : true
        })

    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        this.house_id = options.house_id || ""
        this.getForensicInfo()
        this.getForensicUnderInfo()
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