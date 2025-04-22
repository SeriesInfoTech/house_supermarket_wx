// pages/house/house.js
import { request } from "../../request/index"
import { Toast } from 'tdesign-miniprogram';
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
        // 商品是否被收藏
        isCollect: true,
        //详细信息
        xiangxi: [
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
            { name: "楼盘表", span: 3 },
            { name: "销售企业信息", span: 7 },
            { name: "项目动态", span: 4 },
            { name: "证书信息", span: 4 },
            { name: "户型图", span: 3 },
            { name: "样板房", span: 3 }
        ],
        // 筛选条件
        filterConditions: {
            type: '',       // 类型
            area: '',       // 面积
            unit: '',       // 单元
            state: '',      // 状态
            floor: ''       // 楼层
        },
        Area:'',
        // 虚拟楼盘信息
        lp: [
            { type: '住宅', area: '222', unit: 'A单元 3041', state: '查封' },
            { type: '办公', area: '222', unit: 'A单元 3041', state: '待售' },
            { type: '商品', area: '222', unit: 'A单元 3041', state: '已售' },
            { type: '住宅', area: '222', unit: 'A单元 3041', state: '锁定' },
            { type: '住宅', area: '222', unit: 'A单元 3041', state: '安居房' },
            { type: '商品', area: '222', unit: 'A单元 3041', state: '在线抵押' },
            { type: '住宅', area: '222', unit: 'A单元 3041', state: '查封' },
        ],
        // 销售企业信息
        xiaoshou:[
            { label: "房源许可证号", value: "" },
            { label: "经纪机构名称", value: "" },
            { label: "经纪机构地址", value: "" },
            { label: "经纪机构联系电话", value: "" },
        ],
        XSdetails:{},
        renyuan:[
            { label: "姓名", value: "" },
            { label: "工作证号", value: "" },
            { label: "联系电话", value: "" },
        ],
        RYdetails:{},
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
        // 土地许可
        tudi:[
            { label: "批准机关", value: "" },
            { label: "使用年限", value: "" },
            { label: "土地用途", value: "" },
            { label: "宗地面积", value: "" },
        ],
        TDdetails:{

        },
        // 用地许可
        yongdi:[
            { label: "许可证号", value: "" },
            { label: "项目名称", value: "" },
            { label: "单位名称", value: "" },
            { label: "发证机关", value: "" },
            { label: "发证日期", value: "" },
        ],
        YDdetails:{},
        // 工程许可
        gongcheng:[
            { label: "许可证号", value: "" },
            { label: "项目名称", value: "" },
            { label: "发证机关", value: "" },
            { label: "发证日期", value: "" },
            { label: "用地位置", value: "" },
        ],
        GCdetails: {},
        // 施工许可
        shigong:[
            { label: "许可证号", value: "" },
            { label: "项目名称", value: "" },
            { label: "开工日期", value: "" },
            { label: "竣工日期", value: "" },
            { label: "发证日期", value: "" },
            { label: "建设规模", value: "" },
            { label: "竣工单位", value: "" },
            { label: "设计单位", value: "" },
            { label: "监管单位", value: "" },
            { label: "发证机关", value: "" },
        ],
        SGdetails: {},  //先放后端数据,再将对应数据写入value
        //   户型图
        hxcurrent: 0,

        swiperList: [
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' },
            { image: 'https://pic.nximg.cn/file/20230602/34758415_015647985106_2.jpg' }
        ],
        huxing_tabs: [
            { label: '全部(5)' },
            { label: '二居(5)' },
            { label: '三居(5)' }
        ],
        huxingTagIndex: 0,
        currentImageIndex: -1,

        // 样板房
        yangbancurrent: 0,
        yangban_tabs: [
            { label: "全部(7)" },
            { label: "现代简约风格样板房" },
            { label: "现代简约风格样板房" },
        ],
        yangbanTagIndex: 0,
        yangbancurrentImageIndex: -1,
        // 上方轮播图
        current: 2,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',
        swiperList,
        navigation: { type: 'fraction' },
    },

    // 分享
    showText() {
        Toast({
            context: this,
            selector: '#t-toast',
            message: '请在右上角分享',
        });
    },
    // 收藏
    shoucang() {

    },
    //   tab
    selectItem: function (e) {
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
            hxcurrent: e.detail.current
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
    //   样板房
    onChangeyb(e) {
        console.log('Current Swiper Index:', e.detail.current);
        this.setData({
            yangbancurrent: e.detail.current
        });
    },
    onTagClickyb(e) {
        const index = e.currentTarget.dataset.index;
        this.setData({
            yangbanTagIndex: index
        });
    },
    onImageClickyb(e) {
        const index = e.currentTarget.dataset.index;
        this.setData({
            yangbancurrentImageIndex: index
        })
    },
    //   筛选类型
    typeAction() {
        ActionSheet.show({
            theme: ActionSheetTheme.List,
            selector: '#t-action-type',
            context: this,
            items: [
                { label: '住宅' },
                { label: '办公' },
                { label: '商业' },
            ]
        });
    },
    // 筛选面积
    areaAction() {
        ActionSheet.show({
            theme: ActionSheetTheme.List,
            selector: '#t-action-area',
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
            filterType: 'area'
        });
    },
    // 筛选单元
    unitAction() {
        ActionSheet.show({
            theme: ActionSheetTheme.List,
            selector: '#t-action-unit',
            context: this,
            items: [
                {
                    label: 'A单元',
                },
                {
                    label: 'B单元',
                },
                {
                    label: 'C单元',
                },

            ],
            filterType: 'unit'
        });
    },
    // 筛选状态
    stateAction() {
        ActionSheet.show({
            theme: ActionSheetTheme.state,
            selector: '#t-action-state',
            context: this,
            items: [
                {
                    label: '查封',
                },
                {
                    label: '待售',
                },
                {
                    label: '已售',
                },
                {
                    label: '锁定'
                },
                {
                    label: '安居房'
                },
                {
                    label: '在线抵押'
                }

            ],
            filterType: 'state'
        });
    },
    // 筛选楼层
    floorAction() {
        ActionSheet.show({
            theme: ActionSheetTheme.List,
            selector: '#t-action-floor',
            context: this,
            items: [
                {
                    label: '30层'
                }
            ],
            filterType: 'floor'
        });
    },

    handleType(e) {
        this.setData({
            [`filterConditions.type`]: e.detail.selected.label
        })

    },
    handleArea(e) {
        this.setData({
            [`filterConditions.area`]: (() => {
                const label = e.detail.selected.label;
                if (label === '90m²以下') {
                  return { min: 0, max: 90 };
                } else if (label === '90-120m²') {
                  return { min: 90, max: 120 };
                } else if (label === '120-140m²') {
                  return { min: 120, max: 140 };
                } else if (label === '140m²以上') {
                  return { min: 140, max: Infinity }
                }
                return null;
              })(),
              Area: e.detail.selected.label
        })
        
    },
    handleUnit(e) {
        this.setData({
            [`filterConditions.unit`]: e.detail.selected.label
        })
    },
    handleState(e) {
        this.setData({
            [`filterConditions.state`]: e.detail.selected.label
        })
    },
    handleFloor(e) {
        this.setData({
            [`filterConditions.floor`]: e.detail.selected.label
        })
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