// pages/forsaleHouse/forsaleHouse.js
import { request } from "../../request/index";

Page({
    /**
     * 页面的初始数据
     */
    data: {
        // 基础信息
        house_id: '',
        isShow: true,
        houseImages: [],
        baseInfo: {}, // 项目基本信息

        // 收藏功能
        favoriteImages: {
            collected: 'https://minio.hnssyin.cn/res/20260512/2bb58d6b5a3a4cf1a4460d1765646465.png',
            uncollected: 'https://minio.hnssyin.cn/res/20260512/bac3f6a655494ad9bfd4d284e759189e.png'
        },
        isFavorite: false,
        userId: null,

        // 楼盘信息
        LP_id: 0,

        loupan_details: [
            { label: '绿化率:', value: 'greeneryRate' },
            { label: '容积率:', value: 'plotRatio' },
            { label: '占地面积:', value: 'floorSpace' },
            { label: '总建筑面积:', value: 'totalConstructionArea' },
            { label: '竣工年份:', value: 'completionYear' },
            { label: '总户数:', value: 'totalHouseholds' },
            { label: '物业公司:', value: 'propertyCompany' },
            { label: '物业费:', value: 'propertyFee' },
            { label: '产权年限:', value: 'propertyRightYears' }
        ],
        FloorInfo: {},
        showNoDataHint: true,
        // 销售信息相关数据
        enterpriseInfo: {},
        // 展示
        hx_current: 0,
        hx_autoplay: false,
        hx_duration: 500,
        hx_interval: 5000,
        // 预览
        h_visible: false,
        h_showIndex: false,
        h_closeBtn: false,
        h_deleteBtn: false,
        h_index: 0,

        // 样板房相关数据
        yangbanList: [],
        categoryList: [
            { name: 'bedroom', field: 'bedroomImgUrl', label: '卧室' },
            { name: 'toilet', field: 'toiletImgUrl', label: '卫生间' },
            { name: 'livingroom', field: 'livingroomImgId', label: '客厅' },
            { name: 'kitchen', field: 'kitchenImgId', label: '厨房' }
        ],
        currentYangbanIndex: 0,
        currentCategory: 'bedroom',
        currentYangbanImages: [],
        yangbanSwiperCurrent: 0, // 新增，用于控制当前轮播索引
        disableSwiperAnimation: false, // 新增，用于控制是否禁用切换动画

        // 图片预览
        previewVisible: false,
        previewImages: [],
        previewIndex: 0,

        // 轮播图
        current: 0,
        autoplay: true,
        duration: 500,
        interval: 5000,
        paginationPosition: 'bottom-right',
        navigation: { type: 'fraction' },

        // 楼盘表相关数据--开始
        // 楼盘信息
        CommercialFloorInfo: {},
        // 当前筛选条件
        filter: {
            building: '',   // 楼栋名称
            unitNum: '',   // 单元号
        },

        // 下拉框选项
        buildings: {},          // 所有楼栋数据
        buildingsKeys: [],      // 楼栋名称数组
        buildingIndex: -1,      // 楼栋选中索引

        units: ['全部'],        // 单元列表
        unitIndex: 0,           // 单元选中索引

        // 楼盘表相关数据--结束
    },

    /**
     * 获取楼盘ID
     */
    async LouPanid() {
        try {
            const res = await request({
                url: `/res/projectPresale/getBuilding/${this.house_id}`,
                method: 'GET'
            });
            this.setData({
                LP_id: res.data.data
            });
        } catch (error) {
            console.log(error);
        }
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
                projectType: 1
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

    // ==================== 楼盘表相关方法--开始 ====================

    /**
     * 获取楼盘数据 - 从项目信息中获取
     */
    async getBuildingsData() {
        try {
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: 'GET'
            });

            // 预处理带单位的数据
            let processedData = {};
            if (res.data.data) {
                processedData = { ...res.data.data };

                // 为特定字段添加单位，但保留空值检查
                if (processedData.greeneryRate && processedData.greeneryRate !== '--') {
                    processedData.greeneryRate = processedData.greeneryRate + '%';
                } else {
                    processedData.greeneryRate = '暂无';
                }

                if (processedData.plotRatio && processedData.plotRatio !== '--') {
                    processedData.plotRatio = processedData.plotRatio + '%';
                } else {
                    processedData.plotRatio = '暂无';
                }

                if (processedData.floorSpace && processedData.floorSpace !== '--') {
                    processedData.floorSpace = processedData.floorSpace + '㎡';
                } else {
                    processedData.floorSpace = '暂无';
                }

                if (processedData.totalConstructionArea && processedData.totalConstructionArea !== '--') {
                    processedData.totalConstructionArea = processedData.totalConstructionArea + '㎡';
                } else {
                    processedData.totalConstructionArea = '暂无';
                }

                if (processedData.completionYear && processedData.completionYear !== '--') {
                    processedData.completionYear = processedData.completionYear + '年';
                } else {
                    processedData.completionYear = '暂无';
                }

                if (processedData.totalHouseholds && processedData.totalHouseholds !== '--') {
                    processedData.totalHouseholds = processedData.totalHouseholds + '套';
                } else {
                    processedData.totalHouseholds = '暂无';
                }

                if (processedData.propertyFee && processedData.propertyFee !== '--') {
                    processedData.propertyFee = processedData.propertyFee + '元/月';
                } else {
                    processedData.propertyFee = '暂无';
                }

                if (processedData.propertyRightYears && processedData.propertyRightYears !== '--') {
                    processedData.propertyRightYears = processedData.propertyRightYears + '年';
                } else {
                    processedData.propertyRightYears = '暂无';
                }
            }

            // 设置楼栋数据
            this.setData({
                CommercialFloorInfo: processedData,
                buildings: res.data.data?.buildings || {},
                buildingsKeys: Object.keys(res.data.data?.buildings || {}),
                FloorInfo: res.data.data?.buildings || {},
                showNoDataHint: Object.keys(res.data.data?.buildings || {}).length === 0 // 初始无数据提示
            }, () => {
                if (this.data.buildingsKeys.length > 0) {
                    this.setData({ buildingIndex: 0 }, () => {
                        this.updateUnits(this.data.buildingsKeys[0]);
                    });
                }
            });

        } catch (error) {
            console.error('获取楼盘数据失败:', error);
            this.setData({
                showNoDataHint: true
            });
        }
    },

    updateUnits(buildingName) {
        const buildings = this.data.buildings
        const building = buildings[buildingName]

        if (!building) {
            this.setData({ units: ['全部'] })
            return
        }

        const unitNumbers = Object.keys(building).map(Number).sort((a, b) => a - b)
        this.setData({
            units: ['全部', ...unitNumbers],
            unitIndex: 0
        })

        this.updateFloors(buildingName, 'all')
    },

    updateFloors(buildingName, unitNum) {
        const buildings = this.data.buildings
        const building = buildings[buildingName]

        let allFloors = []

        if (unitNum === 'all') {
            for (let unit in building) {
                allFloors = [...allFloors, ...Object.keys(building[unit]).map(Number)]
            }
        } else {
            const unit = building[unitNum]
            if (unit) {
                allFloors = Object.keys(unit).map(Number)
            }
        }

        allFloors = Array.from(new Set(allFloors)).sort((a, b) => a - b)

        this.setData({
            floors: ['全部', ...allFloors],
            floorIndex: 0
        })
    },

    handleBuildingChange(e) {
        const index = e.detail.value;
        const buildingName = this.data.buildingsKeys[index];
        this.setData({
            buildingIndex: index,
            unitIndex: 0,
            floorIndex: 0
        }, () => {
            this.updateUnits(buildingName);
            this.filterFloorData();
        });
    },

    handleUnitChange(e) {
        const index = e.detail.value;
        this.setData({
            unitIndex: index,
            floorIndex: 0
        }, () => {
            const buildingName = this.data.buildingsKeys[this.data.buildingIndex];
            const unitNum = index === 0 ? '' : this.data.units[index];
            this.updateFloors(buildingName, unitNum);
            this.filterFloorData();
        });
    },

    handleFloorChange(e) {
        const index = e.detail.value;
        this.setData({
            floorIndex: index
        }, () => {
            this.filterFloorData();
        });
    },

    handleAreaChange(e) {
        const index = e.detail.value;
        this.setData({
            areaIndex: index
        }, () => {
            this.filterFloorData();
        });
    },

    handleNatureChange(e) {
        const index = e.detail.value;
        this.setData({
            natureIndex: index
        }, () => {
            this.filterFloorData();
        });
    },

    handleExampleChange(e) {
        const index = e.detail.value;
        this.setData({
            exampleIndex: index
        }, () => {
            this.filterFloorData();
        });
    },

    //======================列表=====================================
    // 根据筛选条件过滤楼盘数据
    filterFloorData() {
        const {
            buildingIndex,
            unitIndex,
            floorIndex,
            areaIndex,
            natureIndex,
            exampleIndex,
            buildings,
            buildingsKeys,
            units,
            floors,
            areas,
            natures,
            examples
        } = this.data;

        // 1. 获取筛选条件
        const filter = {
            building: buildingIndex === -1 ? '' : buildingsKeys[buildingIndex],
            unitNum: unitIndex === 0 ? '' : units[unitIndex],
            floorNum: floorIndex === 0 ? '' : floors[floorIndex],
            areaRange: areaIndex === 0 ? '' : areas[areaIndex],
            nature: natureIndex === 0 ? '' : natures[natureIndex],
            example: exampleIndex === 0 ? '' : examples[exampleIndex]
        };

        // 2. 过滤数据
        let filteredData = {};
        let hasData = false;

        // 2.1 楼栋筛选
        const targetBuildings = filter.building ?
            { [filter.building]: buildings[filter.building] } :
            buildings;

        // 2.2 遍历楼栋
        Object.keys(targetBuildings).forEach(buildingName => {
            const building = targetBuildings[buildingName];
            let filteredUnits = {};

            // 2.3 单元筛选 - 修改这里
            const targetUnits = filter.unitNum === '' ?
                building :
                (building[filter.unitNum] ? { [filter.unitNum]: building[filter.unitNum] } : {});

            // 2.4 遍历单元
            Object.keys(targetUnits).forEach(unitNum => {
                const unit = targetUnits[unitNum];
                let filteredFloors = {};

                // 2.5 楼层筛选 - 修改这里
                const targetFloors = filter.floorNum === '' ?
                    unit :
                    (unit[filter.floorNum] ? { [filter.floorNum]: unit[filter.floorNum] } : {});

                // 2.6 遍历楼层
                Object.keys(targetFloors).forEach(floorNum => {
                    const houses = this.filterHouses(targetFloors[floorNum], filter);

                    if (houses.length > 0) {
                        filteredFloors[floorNum] = houses;
                        hasData = true;
                    }
                });

                if (Object.keys(filteredFloors).length > 0) {
                    filteredUnits[unitNum] = filteredFloors;
                }
            });

            if (Object.keys(filteredUnits).length > 0) {
                filteredData[buildingName] = filteredUnits;
            }
        });

        // 3. 更新数据
        this.setData({
            FloorInfo: filteredData,
            showNoDataHint: !hasData
        });
    },

    // 辅助方法：过滤单个楼层的房屋
    filterHouses(houses, filter) {
        if (!houses) return [];

        return houses.filter(house => {
            // 1. 性质筛选
            if (filter.nature && filter.nature !== '全部') {
                const natureText = this.getNatureText(house.nature);
                if (natureText !== filter.nature) return false;
            }

            // 2. 面积筛选
            if (filter.areaRange && filter.areaRange !== '全部' && house.totalArea) {
                const area = parseFloat(house.totalArea);
                switch (filter.areaRange) {
                    case '90m²以下': if (area >= 90) return false; break;
                    case '90-120m²': if (area < 90 || area >= 120) return false; break;
                    case '120-140m²': if (area < 120 || area >= 140) return false; break;
                    case '140m²以上': if (area < 140) return false; break;
                }
            }

            // 3. 类型筛选
            if (filter.example && filter.example !== '全部') {
                const exampleText = this.getExampleText(house.example);
                if (exampleText !== filter.example) return false;
            }

            return true;
        });
    },

    // 获取性质文本
    getNatureText(nature) {
        return nature === 0 ? '商品' :
            nature === 1 ? '出租' :
                nature === 2 ? '二手' : '其他';
    },

    // 获取类型文本
    getExampleText(example) {
        return example === 1 ? '样板房' : '实体房';
    },

    // ==================== 楼盘表相关方法--结束 ====================

    // ==================== 基础信息相关方法 ====================
    /**
     * 获取轮播图
     */
    async getImages() {
        try {
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: 'GET'
            });

            // 使用项目外观图作为轮播图
            if (res.data.data && res.data.data.img) {
                this.setData({
                    houseImages: res.data.data.img
                });
            }
        } catch (error) {
            console.log('获取轮播图失败:', error);
        }
    },

    /**
     * 获取基本信息 - 从项目信息中获取
     */
    async getBaseInfo() {
        try {
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: 'GET',
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    baseInfo: res.data.data
                });
            }
        } catch (error) {
            console.log('获取基本信息失败:', error);
        }
    },

    // ==================== 销售信息相关方法 ====================
    /**
     * 获取销售公司信息 - 从项目信息中提取
     */
    async getCompanyInfo() {
        try {
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    companyInfo: res.data.data.salesOrganization || {}
                });
            }
        } catch (error) {
            console.log('获取销售公司信息失败:', error);
        }
    },

    /**
     * 获取销售人员信息 - 从项目信息中提取
     */
    async getBrokerInfo() {
        try {
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    brokerInfo: res.data.data.salesPerson || {}
                });
            }
        } catch (error) {
            console.log('获取销售人员信息失败:', error);
        }
    },
    // 获取企业信息的方法
    async getEnterpriseInfo() {
        try {
            const res = await request({
                url: `/res/projectPresale/getEnterprise/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    enterpriseInfo: res.data.data
                });
            }
        } catch (error) {
            console.log('获取企业信息失败:', error);
        }
    },
    /**
     * 预览营业执照图片
     */
    previewLicenseImage(e) {
        const url = e.currentTarget.dataset.url;
        if (url) {
            wx.previewImage({
                urls: [url]
            });
        }
    },

    // ====================项目信息相关方法======================
    async getProInfo() {
        try {
            // 使用项目基本信息作为项目信息
            const res = await request({
                url: `/res/projectPresale/${this.house_id}`,
                method: "GET"
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    proInfo_box: res.data.data.projectInfo || {}
                });
            }
        } catch (error) {
            console.log(error);
        }
    },

    // ==================== 页面生命周期 ====================
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
        this.house_id = options.house_id;
        await this.LouPanid();
        this.getImages();
        this.getBaseInfo();
        this.getBuildingsData();
        this.getCompanyInfo();
        this.getBrokerInfo();
        this.getProInfo();
        this.getEnterpriseInfo();
        this.checkFavoriteStatus();
    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    }
});