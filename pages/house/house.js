// pages/house/house.js
import { Toast } from 'tdesign-miniprogram';
import { request } from "../../request/index";

Page({
    /**
     * 页面的初始数据
     */
    data: {
        // 基础信息
        house_id: '',
        isCollect: true,
        houseImages: [],
        baseInfo: {}, // 项目基本信息
        loupanInfo: {},
        buildingHousesInfo: {}, //楼栋下所有房源信息
        maxDisplayHouses: 50, // 限制最大显示房源数

        // 楼盘信息
        LP_id: '',

        loupan_details: [
            { label: '楼盘名称:', value: 'projectName' },
            { label: '房屋性质：', value: 'propertyType' },
            { label: '房屋类型：', value: 'mainHouseType' },
            { label: '装修情况：', value: 'decorationStandard' },
            { label: '容积率：', value: 'areaRate' },
            { label: '绿地率：', value: 'greeneryRate' },
            { label: '占地面积：', value: 'floorArea' },
            { label: '总建面积：', value: 'totalArea' },
            { label: '总户数：', value: 'totalHouses' },
            { label: '物业费：', value: 'propertyFee' },
            { label: '物业公司：', value: 'propertyCompany' },
            { label: '项目公司：', value: 'projectCompany' },
            { label: '竣工时间：', value: 'completedTime' },
            { label: '交付时间：', value: 'deliveryTime' },
            { label: '周边配套：', value: 'surroundingInfo' }
        ],
        FloorInfo: {},
        showNoDataHint: true,

        // 销售信息
        companyInfo: {},
        brokerInfo: {},
        xiaoshou: [
            { label: '机构全名：', value: 'projectCompany' },
            { label: '售楼电话：', value: 'phoneConsultation' },
            { label: '项目地址：', value: 'projectAddress' }
        ],
        renyuan: [
            // 销售人员信息从项目信息中提取
        ],
        // 项目信息--开始
        proInfo_box: {},
        proInfo: [
            { label: '项目名称：', value: 'projectName' },
            { label: '开发商：', value: 'projectCompany' },
            { label: '售楼电话：', value: 'salesPhone' },
            { label: '项目地址：', value: 'projectAddress' },
            { label: '备案均价：', value: 'referenceValue' },
            { label: '最新开盘：', value: 'latestOpening' },
            { label: '主力户型：', value: 'mainHouseType' },
            { label: '物业类型：', value: 'propertyType' },
            { label: '装修标准：', value: 'decorationStandard' },
            { label: '容积率：', value: 'areaRate' },
            { label: '绿化率：', value: 'greeneryRate' },
            { label: '占地面积：', value: 'floorArea' },
            { label: '总建筑面积：', value: 'totalArea' },
            { label: '总户数：', value: 'totalHouses' },
            { label: '车位数：', value: 'parkingSpaces' },
            { label: '物业公司：', value: 'propertyCompany' },
            { label: '物业费：', value: 'propertyFee' },
            { label: '竣工时间：', value: 'completedTime' },
            { label: '预计交付：', value: 'deliveryTime' }
        ],
        // 项目信息--结束

        // 证书信息相关数据
        cerInfo: [
            { label: '批准机关', value: 'approvalAuthority' },
            { label: '使用年限', value: 'usagePeriod' },
            { label: '土地用途', value: 'landPurpose' },
            { label: '宗地面积', value: 'parcelArea' },
        ],
        cerInfo_box: [],
        cerInfo_item: 0,
        cerInfoList: [],
        showCerInfo: false,

        // 建筑用地规划许可证
        landUserPermitVOList: [
            { label: '许可证编号', value: 'landPermitNumber' },
            { label: '单位名称', value: 'compantName' },
            { label: '发证机关', value: 'issuingAuthority' },
            { label: '发证日期', value: 'issueDate' },
            { label: '项目名称', value: 'projectName' },
        ],
        landUserPermitVO: [],
        landUserPermitVOList_item: 0,
        landUserPermitDisplayList: [],
        showUserPer: false,

        // 建筑工程规划许可证
        buildingPlanPermitVOList: [
            { label: '许可证编号', value: 'constructionPlanPermitNumber' },
            { label: '项目名称', value: 'projectName' },
            { label: '发证机关', value: 'issuingAuthority' },
            { label: '发证日期', value: 'issueDate' },
            { label: '用地位置', value: 'usageLocation' },
        ],
        buildingPlanPermitVO: [],
        buildingPlanPermitVOList_item: 0,
        buildingPlanPermitDisplayList: [],
        showbuiPlan: false,

        // 建筑施工许可证
        constructionPermitVOList: [
            { label: '许可证编号', value: 'constructionPermitNumber' },
            { label: '项目名称', value: 'projectName' },
            { label: '开工日期', value: 'startDate' },
            { label: '竣工日期', value: 'completionDate' },
            { label: '发证日期', value: 'issueDate' },
            { label: '建设规模', value: 'constructionScale' },
            { label: '施工单位', value: 'contractor' },
            { label: '设计单位', value: 'designer' },
            { label: '监管单位', value: 'supervisor' },
            { label: '发证机关', value: 'issuingAuthority' },
        ],
        constructionPermitVO: [],
        constructionPermitVOList_item: 0,
        constructionPermitDisplayList: [],
        showConster: false,

        // 户型图相关数据
        huxingTabs: [
            { label: "全部", name: "all", roomNum: null },
            { label: "0室", name: "0", roomNum: 0 },
            { label: "1室", name: "1", roomNum: 1 },
            { label: "2室", name: "2", roomNum: 2 },
            { label: "3室", name: "3", roomNum: 3 },
            { label: "4室", name: "4", roomNum: 4 }
        ],
        activeType: "all",
        roomList_box: [],
        proCurrentIndex: 0,
        roomListFull: [],          // 完整户型信息列表
        currentHouseType: "",      // 当前户型（如"3室1厅"）
        currentHouseArea: "",      // 当前面积
        currentHouseTowards: "",    // 当前朝向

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
        CommercialFloorInfo: {},
        // 当前筛选条件
        filter: {
            building: '',   // 楼栋名称
            unitNum: '',    // 单元号
        },

        // 下拉框选项
        buildings: [],          // 所有楼栋数据
        buildingIndex: -1,      // 楼栋选中索引

        units: [],        // 单元列表
        unitIndex: 0,           // 单元选中索引

        floors: ['全部'],       // 楼层列表
        floorIndex: 0,          // 楼层选中索引

        // 分页加载相关字段
        pageNum: 1,
        pageSize: 20,           // 每页显示数量
        allFloorData: {},       // 存储所有原始数据（未过滤）
        loadedAll: false,       // 是否已加载完所有数据
        // 楼盘表相关数据--结束
    },

    /**
     * 获取楼盘ID
     */
    async LouPanid() {
        try {
            const res = await request({
                url: `/res/areabuilding/getBuildingByPlotId/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.data && res.data.data.list && res.data.data.list.length > 0) {
                this.setData({
                    LP_id: res.data.data.list[0].id
                });
            } else {
                this.setData({
                    LP_id: ''
                });
            }
        } catch (error) {
            console.log("获取楼盘ID失败:", error);
            this.setData({
                LP_id: ''
            });
        }
    },

    // ==================== 楼盘表相关方法--开始 ====================
    async getLoupanInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: "GET"
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    loupanInfo: res.data.data
                });
            }
        } catch (error) {
            console.log(error);
        }
    },

    /**
     * 获取楼栋列表
     */
    async getBuildingList() {
        try {
            const res = await request({
                url: `/res/areabuilding/getBuildingByPlotId/${this.house_id}`,
                method: 'GET',
            });

            const buildings = res.data.data.list || [];
            this.setData({
                buildings: buildings,
                buildingIndex: buildings.length > 0 ? 0 : -1
            });

            // 初始化默认选中第一个楼栋
            if (buildings.length > 0) {
                const firstBuilding = buildings[0];
                this.getUnitList(firstBuilding.id);
            }
        } catch (error) {
            console.log('获取楼栋列表失败:', error);
        }
    },

    /**
     * 获取单元列表
     */
    async getUnitList(buildingId) {
        try {
            const res = await request({
                url: `/res/areaplotunit/getUnitByBuildingId/${buildingId}`,
                method: 'GET',
            });

            // 根据接口文档，正确处理分页响应数据
            const units = res.data.data?.list || [];
            this.setData({
                units: [{ unitNum: '全部' }, ...units],
                unitIndex: 0
            });
        } catch (error) {
            console.log('获取单元列表失败:', error);
        }
    },

    /**
     * 楼栋变化处理
     */
    handleBuildingChange(e) {
        const index = e.detail.value;
        this.setData({
            buildingIndex: index,
            unitIndex: 0,
            floorIndex: 0
        });

        const selectedBuilding = this.data.buildings[index];
        if (selectedBuilding) {
            this.getUnitList(selectedBuilding.id);
        }

        this.loadMoreFloors();
    },

    /**
     * 单元变化处理
     */
    handleUnitChange(e) {
        const index = e.detail.value;
        this.setData({
            unitIndex: index,
            floorIndex: 0
        });

        this.loadMoreFloors();
    },

    /**
     * 获取楼盘数据 - 从项目信息中获取
     */
    async getBuildingsData() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET'
            });

            let processedData = {};
            if (res.data.data) {
                processedData = { ...res.data.data };
                // 添加单位处理...
                if (processedData.floorArea && processedData.floorArea !== '--') {
                    processedData.floorArea = processedData.floorArea + '㎡';
                } else {
                    processedData.floorArea = '暂无';
                }
                // 其他字段类似处理...
            }

            this.setData({
                CommercialFloorInfo: processedData,
                buildings: res.data.data?.buildings || {},
                FloorInfo: {}, // 清空旧数据
                showNoDataHint: Object.keys(res.data.data?.buildings || {}).length === 0
            }, () => {
                if (this.data.buildings.length > 0) {
                    this.setData({ buildingIndex: 0 }, () => {
                        this.updateUnits(this.data.buildings[0].id);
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

    /**
     * 获取楼栋下所有房源信息
     */
    async getBuildingHousesInfo() {
        if (!this.data.LP_id) return;

        wx.showLoading({
            title: '加载中...',
            mask: true
        });

        try {
            const res = await request({
                url: `/res/areabuilding/getBuildingById/${this.data.LP_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                const processedData = this.processBuildingHousesData(res.data.data);
                const displayData = this.optimizeDisplayData(processedData);

                // 保存完整数据用于分页
                this.setData({
                    buildingHousesInfo: processedData,
                    allFloorData: processedData, // 保存原始数据
                    FloorInfo: displayData,
                    showNoDataHint: Object.keys(displayData).length === 0
                });
            } else {
                this.setData({
                    buildingHousesInfo: {},
                    allFloorData: {},
                    FloorInfo: {},
                    showNoDataHint: true
                });
            }
        } catch (error) {
            console.error('获取楼栋房源信息异常:', error);
            this.setData({
                buildingHousesInfo: {},
                allFloorData: {},
                FloorInfo: {},
                showNoDataHint: true
            });
        } finally {
            wx.hideLoading();
        }
    },

    // 优化显示数据，避免DOM节点过多
    optimizeDisplayData(data) {
        if (!data || Object.keys(data).length === 0) return {};

        const result = {};
        let houseCount = 0;
        const maxHouses = this.data.maxDisplayHouses;

        for (let buildingName in data) {
            if (houseCount >= maxHouses) break;

            result[buildingName] = {};
            const building = data[buildingName];

            for (let unitNum in building) {
                if (houseCount >= maxHouses) break;

                result[buildingName][unitNum] = {};
                const unit = building[unitNum];

                for (let floorNum in unit) {
                    if (houseCount >= maxHouses) break;

                    const houses = unit[floorNum];
                    if (Array.isArray(houses)) {
                        const limitedHouses = houses.slice(0, Math.min(houses.length, 10));
                        result[buildingName][unitNum][floorNum] = limitedHouses;
                        houseCount += limitedHouses.length;
                    } else {
                        result[buildingName][unitNum][floorNum] = houses;
                    }

                    if (houseCount >= maxHouses) break;
                }

                if (houseCount >= maxHouses) break;
            }

            if (houseCount >= maxHouses) break;
        }

        return result;
    },

    // 分页加载逻辑
    loadMoreFloors() {
        if (this.data.loadedAll) return;

        const start = (this.data.pageNum - 1) * this.data.pageSize;
        const end = start + this.data.pageSize;

        const newData = this.data.allFloorData;
        const filteredData = this.filterFloorData();

        // 只取当前页的数据
        const pageData = {};
        let count = 0;

        for (let building in filteredData) {
            if (count >= this.data.pageSize) break;

            pageData[building] = {};
            for (let unit in filteredData[building]) {
                if (count >= this.data.pageSize) break;

                pageData[building][unit] = {};
                for (let floor in filteredData[building][unit]) {
                    if (count >= this.data.pageSize) break;

                    pageData[building][unit][floor] = filteredData[building][unit][floor];
                    count++;
                }
            }
        }

        this.setData({
            FloorInfo: pageData,
            pageNum: this.data.pageNum + 1,
            loadedAll: count < this.data.pageSize
        });
    },

    // 筛选并返回当前符合条件的数据（不考虑分页）
    filterFloorData() {
        const {
            buildingIndex,
            unitIndex,
            floorIndex,
            areaIndex,
            natureIndex,
            exampleIndex,
            buildings,
            units,
            floors,
            areas,
            natures,
            examples
        } = this.data;

        const filter = {
            building: buildingIndex === -1 ? '' : buildings[buildingIndex].id,
            unitNum: unitIndex === 0 ? '' : units[unitIndex].unitNum,
            floorNum: floorIndex === 0 ? '' : floors[floorIndex],
            areaRange: areaIndex === 0 ? '' : areas[areaIndex],
            nature: natureIndex === 0 ? '' : natures[natureIndex],
            example: exampleIndex === 0 ? '' : examples[exampleIndex]
        };

        let filteredData = {};
        let hasData = false;

        const targetBuildings = filter.building ? { [filter.building]: buildings.find(b => b.id === filter.building) } : buildings;

        Object.keys(targetBuildings).forEach(buildingId => {
            const building = targetBuildings[buildingId];
            let filteredUnits = {};

            const targetUnits = filter.unitNum === '' ? units : (units.find(u => u.unitNum === filter.unitNum) ? [units.find(u => u.unitNum === filter.unitNum)] : []);

            Object.keys(targetUnits).forEach(unitNum => {
                const unit = targetUnits[unitNum];
                let filteredFloors = {};

                const targetFloors = filter.floorNum === '' ? unit : (unit[filter.floorNum] ? { [filter.floorNum]: unit[filter.floorNum] } : {});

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
                filteredData[buildingId] = filteredUnits;
            }
        });

        return filteredData;
    },

    // 过滤单个房源
    filterHouses(houses, filter) {
        if (!houses) return [];

        return houses.filter(house => {
            if (filter.nature && filter.nature !== '全部') {
                const natureText = this.getNatureText(house.nature);
                if (natureText !== filter.nature) return false;
            }

            if (filter.areaRange && filter.areaRange !== '全部' && house.totalArea) {
                const area = parseFloat(house.totalArea);
                switch (filter.areaRange) {
                    case '90m²以下': if (area >= 90) return false; break;
                    case '90-120m²': if (area < 90 || area >= 120) return false; break;
                    case '120-140m²': if (area < 120 || area >= 140) return false; break;
                    case '140m²以上': if (area < 140) return false; break;
                }
            }

            if (filter.example && filter.example !== '全部') {
                const exampleText = this.getExampleText(house.example);
                if (exampleText !== filter.example) return false;
            }

            return true;
        }).slice(0, this.data.maxDisplayHouses);
    },

    /**
     * 处理楼栋房源数据结构
     */
    processBuildingHousesData(data) {
        if (typeof data === 'object' && data !== null) {
            let isValid = true;
            for (let buildingName in data) {
                if (typeof data[buildingName] !== 'object') {
                    isValid = false;
                    break;
                }
            }
            if (isValid) return data;
        }

        let result = {};
        if (data && typeof data === 'object') {
            Object.keys(data).forEach(buildingName => {
                const building = data[buildingName];
                if (typeof building === 'object' && building !== null) {
                    result[buildingName] = {};

                    Object.keys(building).forEach(unitKey => {
                        const unit = building[unitKey];
                        if (typeof unit === 'object' && unit !== null) {
                            result[buildingName][unitKey] = {};

                            Object.keys(unit).forEach(floorKey => {
                                const floor = unit[floorKey];
                                result[buildingName][unitKey][floorKey] = floor;
                            });
                        }
                    });
                }
            });
        }
        return result;
    },

    updateUnits(buildingId) {
        this.getUnitList(buildingId);
    },

    updateFloors(buildingName, unitNum) {
        const buildings = this.data.buildings;
        const building = buildings.find(b => b.name === buildingName);

        let allFloors = [];
        if (unitNum === 'all') {
            for (let unit in building) {
                allFloors = [...allFloors, ...Object.keys(building[unit]).map(Number)];
            }
        } else {
            const unit = building[unitNum];
            if (unit) {
                allFloors = Object.keys(unit).map(Number);
            }
        }

        allFloors = Array.from(new Set(allFloors)).sort((a, b) => a - b);

        this.setData({
            floors: ['全部', ...allFloors],
            floorIndex: 0
        });
    },

    handleFloorChange(e) {
        const index = e.detail.value;
        this.setData({
            floorIndex: index
        }, () => {
            this.loadMoreFloors();
        });
    },

    handleAreaChange(e) {
        const index = e.detail.value;
        this.setData({
            areaIndex: index
        }, () => {
            this.loadMoreFloors();
        });
    },

    handleNatureChange(e) {
        const index = e.detail.value;
        this.setData({
            natureIndex: index
        }, () => {
            this.loadMoreFloors();
        });
    },

    handleExampleChange(e) {
        const index = e.detail.value;
        this.setData({
            exampleIndex: index
        }, () => {
            this.loadMoreFloors();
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
    async getImages() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.data && res.data.data.img) {
                this.setData({
                    houseImages: res.data.data.img
                });
            }
        } catch (error) {
            console.log('获取轮播图失败:', error);
        }
    },

    async getBaseInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET',
            });

            if (res.data.code === 0 && res.data.data) {
                let processedData = { ...res.data.data };
                if (processedData.projectLabel && typeof processedData.projectLabel === 'string') {
                    processedData.labels = processedData.projectLabel.split(',').filter(tag => tag.trim() !== '');
                } else if (!processedData.labels) {
                    processedData.labels = [];
                }

                this.setData({
                    baseInfo: processedData
                });
            }
        } catch (error) {
            console.log('获取基本信息失败:', error);
        }
    },

    // ==================== 销售信息相关方法 ====================
    async getCompanyInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    companyInfo: res.data.data
                });
            }
        } catch (error) {
            console.log('获取销售公司信息失败:', error);
        }
    },

    async getBrokerInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    brokerInfo: res.data.data
                });
            }
        } catch (error) {
            console.log('获取销售人员信息失败:', error);
        }
    },

    // ====================项目信息相关方法======================
    async getProInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: "GET"
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    proInfo_box: res.data.data
                });
            }
        } catch (error) {
            console.log(error);
        }
    },

    // ==================== 证书信息相关方法 ====================
    handleCerInfoChange(e) {
        this.setData({ cerInfo_item: e.detail.value }, () => {
            this.getCerInfoList();
        });
    },

    handleLandUserPermitChange(e) {
        this.setData({ landUserPermitVOList_item: e.detail.value }, () => {
            this.getLandUserPermitDisplayList();
        });
    },

    handleBuildingPlanPermitChange(e) {
        this.setData({ buildingPlanPermitVOList_item: e.detail.value }, () => {
            this.getBuildingPlanPermitDisplayList();
        });
    },

    handleConstructionPermitChange(e) {
        this.setData({ constructionPermitVOList_item: e.detail.value }, () => {
            this.getConstructionPermitDisplayList();
        });
    },

    async getCertificateInfo() {
        try {
            const res = await request({
                url: '/res/certificate/getAllCertificate',
                method: 'GET',
                data: {
                    poapId: this.house_id
                }
            });

            this.setData(
                {
                    cerInfo_box: res.data.data?.landContractInfoVOList || [],
                    cerInfo_item: 0,
                    landUserPermitVO: res.data.data?.landUserPermitVOList || [],
                    landUserPermitVOList_item: 0,
                    buildingPlanPermitVO: res.data.data?.buildingPlanPermitVOList || [],
                    buildingPlanPermitVOList_item: 0,
                    constructionPermitVO: res.data.data?.constructionPermitVOList || [],
                    constructionPermitVOList_item: 0
                },
                () => {
                    this.getCerInfoList();
                    this.getLandUserPermitDisplayList();
                    this.getBuildingPlanPermitDisplayList();
                    this.getConstructionPermitDisplayList();
                }
            );
        } catch (error) {
            console.log('获取证书信息失败:', error);
            this.setData({
                cerInfo_box: [],
                landUserPermitVO: [],
                buildingPlanPermitVO: [],
                constructionPermitVO: []
            }, () => {
                this.getCerInfoList();
                this.getLandUserPermitDisplayList();
                this.getBuildingPlanPermitDisplayList();
                this.getConstructionPermitDisplayList();
            });
        }
    },

    getCerInfoList() {
        const { cerInfo_box, cerInfo_item, cerInfo } = this.data;
        if (!cerInfo_box || cerInfo_box.length === 0) {
            this.setData({
                showCerInfo: false,
                cerInfoList: cerInfo.map(item => ({
                    label: item.label,
                    value: "暂无"
                }))
            });
            return;
        }

        const currentData = cerInfo_box[cerInfo_item] || {};
        this.setData({
            showCerInfo: true,
            cerInfoList: cerInfo.map(item => ({
                label: item.label,
                value: currentData[item.value] || "暂无"
            }))
        });
    },

    getLandUserPermitDisplayList() {
        const { landUserPermitVO, landUserPermitVOList_item, landUserPermitVOList } = this.data;
        if (!landUserPermitVO || landUserPermitVO.length === 0) {
            this.setData({
                showUserPer: false,
                landUserPermitDisplayList: landUserPermitVOList.map(item => ({
                    label: item.label,
                    value: "暂无"
                }))
            });
            return;
        }

        const currentData = landUserPermitVO[landUserPermitVOList_item] || {};
        this.setData({
            showUserPer: true,
            landUserPermitDisplayList: landUserPermitVOList.map(item => ({
                label: item.label,
                value: currentData[item.value] || "暂无"
            }))
        });
    },

    getBuildingPlanPermitDisplayList() {
        const { buildingPlanPermitVO, buildingPlanPermitVOList_item, buildingPlanPermitVOList } = this.data;
        if (!buildingPlanPermitVO || buildingPlanPermitVO.length === 0) {
            this.setData({
                showbuiPlan: false,
                buildingPlanPermitDisplayList: buildingPlanPermitVOList.map(item => ({
                    label: item.label,
                    value: "暂无"
                }))
            });
            return;
        }

        const currentData = buildingPlanPermitVO[buildingPlanPermitVOList_item] || {};
        this.setData({
            showbuiPlan: true,
            buildingPlanPermitDisplayList: buildingPlanPermitVOList.map(item => ({
                label: item.label,
                value: currentData[item.value] || "暂无"
            }))
        });
    },

    getConstructionPermitDisplayList() {
        const { constructionPermitVO, constructionPermitVOList_item, constructionPermitVOList } = this.data;
        if (!constructionPermitVO || constructionPermitVO.length === 0) {
            this.setData({
                showConster: false,
                constructionPermitDisplayList: constructionPermitVOList.map(item => ({
                    label: item.label,
                    value: "暂无"
                }))
            });
            return;
        }

        const currentData = constructionPermitVO[constructionPermitVOList_item] || {};
        this.setData({
            showConster: true,
            constructionPermitDisplayList: constructionPermitVOList.map(item => ({
                label: item.label,
                value: currentData[item.value] || "暂无"
            }))
        });
    },

    // ==================== 户型图相关方法 ====================
    async getHouseTypeInfo(roomNum = null) {
        try {
            const data = { plotId: this.house_id };
            if (roomNum !== null) data.roomNum = roomNum;

            const res = await request({
                url: '/res/areaplottype/getTypesByPlotId',
                method: 'GET',
                data: data
            });

            const roomList = Array.isArray(res.data.data) ? res.data.data : [];
            const processedList = roomList.map(item => ({
                imageUrl: item.urls && item.urls.length > 0 ? item.urls[0].url : '',
                roomType: `${item.roomNum || '-'}室${item.hallNum || '-'}厅${item.kitchenNum || '-'}厨${item.bathroomNum || '-'}卫`,
                area: item.houseArea,
                towards: item.towards
            })).filter(item => item.imageUrl);

            this.setData({
                roomList_box: processedList.map(item => item.imageUrl),
                roomListFull: processedList
            }, () => {
                if (processedList.length > 0) {
                    this.setData({
                        currentHouseType: processedList[0].roomType,
                        currentHouseArea: processedList[0].area,
                        currentHouseTowards: processedList[0].towards
                    });
                }
            });
        } catch (error) {
            console.log(error);
            this.setData({
                roomList_box: [],
                roomListFull: []
            });
        }
    },

    handleTabClick(e) {
        const { name, roomnum } = e.currentTarget.dataset;
        const roomNumMap = {
            'all': null,
            '0': 0,
            '1': 1,
            '2': 2,
            '3': 3,
            '4': 4
        };
        this.setData({
            activeType: name
        });
        this.getHouseTypeInfo(roomNumMap[name]);
    },
    hx_onChange(e) {
        const { current } = e.detail;
        const { roomListFull } = this.data;

        if (roomListFull && roomListFull[current]) {
            const currentHouse = roomListFull[current];
            this.setData({
                h_index: current,
                currentHouseType: currentHouse.roomType || "暂无",
                currentHouseArea: currentHouse.area || "暂无",
                currentHouseTowards: currentHouse.towards || "暂无"
            });
        }
    },

    h_onClick() {
        this.setData({
            h_showIndex: true,
            h_visible: true,
        });
    },
    h_onChange(e) {
        const { index } = e.detail;
        console.log('change', index);
    },
    h_onDelete(e) {
        const { index } = e.detail;
        Toast({
            context: this,
            selector: '#t-toast',
            message: `删除第${index + 1}个`,
        });
    },

    h_onClose(e) {
        const { trigger } = e.detail;
        console.log(trigger);
        this.setData({
            h_visible: false,
        });
    },

    // ==================== 样板房相关方法 ====================
    /**
     * 获取样板房信息
     */
    async getScreedInfo() {
        wx.showLoading({
            title: '加载中...',
        });
        try {
            const res = await request({
                url: '/res/modelHouse/getModelHouse',
                method: 'GET',
                data: {
                    poapId: this.house_id
                }
            });

            wx.hideLoading();

            if (res.data.code === 0 && res.data.data) {
                this.processYangbanData(res.data.data);
            } else {
                wx.showToast({
                    title: '暂无样板房数据',
                    icon: 'none'
                });
                this.setData({
                    yangbanList: [],
                    yangbanSwiperCurrent: 0
                });
            }
        } catch (error) {
            wx.hideLoading();
            console.error('获取样板房数据失败:', error);
            wx.showToast({
                title: '获取样板房数据失败',
                icon: 'none'
            });
            this.setData({
                yangbanList: [],
                yangbanSwiperCurrent: 0
            });
        }
    },

    /**
     * 处理样板房数据
     */
    processYangbanData(data) {
        if (!data || data.length === 0) {
            this.setData({
                yangbanList: [],
                currentYangban: null,
                currentYangbanImages: [],
                yangbanSwiperCurrent: 0
            });
            return;
        }

        // 处理数据，确保每个样板房都有必要的字段
        const processedData = data.map(item => {
            return {
                ...item,
                bedroomImgUrl: item.bedroomImgUrl || [],
                toiletImgUrl: item.toiletImgUrl || [],
                livingroomImgId: item.livingroomImgId || [],
                kitchenImgId: item.kitchenImgId || [],
                areaPlotHouseDTO: item.areaPlotHouseDTO || {
                    num: '--',
                    state: 3,
                    unitHouse: '--',
                    totalArea: '--',
                    nature: 3,
                    example: 3,
                    unitAttic: '--',
                    unitBasement: '--',
                    totalFee: '--',
                    decorated: '暂无',
                    materials: '暂无',
                    technology: '暂无',
                    detail: '暂无'
                }
            };
        });

        // 设置默认显示的样板房和图片
        const firstYangban = processedData[0];
        let initialImages = [];
        let initialCategory = 'bedroom';

        // 查找第一个有图片的分类
        for (const category of this.data.categoryList) {
            if (firstYangban[category.field] && firstYangban[category.field].length > 0) {
                initialImages = firstYangban[category.field];
                initialCategory = category.name;
                break;
            }
        }

        this.setData({
            yangbanList: processedData,
            currentYangban: firstYangban,
            currentYangbanImages: initialImages,
            currentCategory: initialCategory,
            currentYangbanIndex: 0,
            yangbanSwiperCurrent: 0,
            disableSwiperAnimation: false
        });
    },

    /**
     * 切换样板房
     */
    switchYangban(e) {
        const index = e.currentTarget.dataset.index;
        const yangban = this.data.yangbanList[index];

        if (!yangban || index === this.data.currentYangbanIndex) return;

        // 保持当前分类，如果没有则使用第一个有图片的分类
        let images = [];
        let category = this.data.currentCategory;

        // 检查当前分类是否有图片
        const currentCategoryConfig = this.data.categoryList.find(item => item.name === category);
        if (currentCategoryConfig && yangban[currentCategoryConfig.field]?.length > 0) {
            images = yangban[currentCategoryConfig.field];
        } else {
            // 查找第一个有图片的分类
            for (const cat of this.data.categoryList) {
                if (yangban[cat.field]?.length > 0) {
                    images = yangban[cat.field];
                    category = cat.name;
                    break;
                }
            }
        }

        this.setData({
            disableSwiperAnimation: true, // 禁用切换动画
            currentYangbanIndex: index,
            currentYangban: yangban,
            currentYangbanImages: images || [],
            currentCategory: category,
            yangbanSwiperCurrent: 0 // 重置轮播索引
        }, () => {
            // 在下一个时间周期重新启用动画
            setTimeout(() => {
                this.setData({
                    disableSwiperAnimation: false
                });
            }, 50);
        });
    },

    /**
     * 切换图片分类
     */
    switchCategory(e) {
        const category = e.currentTarget.dataset.category;
        const currentYangban = this.data.yangbanList[this.data.currentYangbanIndex];

        if (!currentYangban || category === this.data.currentCategory) return;

        const field = this.data.categoryList.find(item => item.name === category)?.field;

        if (field && currentYangban[field]?.length > 0) {
            this.setData({
                disableSwiperAnimation: true, // 禁用切换动画
                currentCategory: category,
                currentYangbanImages: currentYangban[field],
                yangbanSwiperCurrent: 0 // 重置轮播索引
            }, () => {
                // 在下一个时间周期重新启用动画
                setTimeout(() => {
                    this.setData({
                        disableSwiperAnimation: false
                    });
                }, 50);
            });
        } else {
            wx.showToast({
                title: '该分类暂无图片',
                icon: 'none'
            });
        }
    },

    /**
     * 轮播变化处理 - 禁止自动切换样板房
     */
    onYangbanSwiperChange(e) {
        // 只更新当前轮播索引，不自动切换样板房
        this.setData({
            yangbanSwiperCurrent: e.detail.current
        });
    },

    /**
     * 预览图片
     */
    previewYangbanImage(e) {
        const index = e.currentTarget.dataset.index;
        if (!this.data.currentYangbanImages || this.data.currentYangbanImages.length === 0) {
            return;
        }

        // 确保图片URL是字符串数组
        const previewImages = this.data.currentYangbanImages.map(img => {
            return typeof img === 'string' ? img : img.url || '';
        }).filter(img => img);

        if (previewImages.length === 0) {
            wx.showToast({
                title: '暂无有效图片',
                icon: 'none'
            });
            return;
        }

        this.setData({
            previewVisible: true,
            previewImages: previewImages,
            previewIndex: Math.min(index, previewImages.length - 1) // 确保不越界
        });
    },

    /**
     * 关闭预览
     */
    onPreviewClose() {
        this.setData({
            previewVisible: false,
            previewImages: [],
            previewIndex: 0
        });
    },

    // ==================== 页面生命周期 ====================
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
        this.house_id = options.house_id;

        // 先获取楼盘ID
        await this.LouPanid();

        // 并行执行其他请求
        await Promise.all([
            this.getImages(),
            this.getBaseInfo(),
            this.getCompanyInfo(),
            this.getBrokerInfo(),
            this.getCertificateInfo(),
            this.getHouseTypeInfo(),
            this.getScreedInfo(),
            this.getProInfo(),
            this.getLoupanInfo(), // 添加这一行
            this.getBuildingList() // 使用新的获取楼栋列表方法
        ]).catch(error => {
            console.error("部分数据获取失败:", error);
        });

        // 最后获取楼栋房源信息
        if (this.data.LP_id) {
            await this.getBuildingHousesInfo();
        } else {
            console.log("未获取到楼盘ID，无法获取楼栋房源信息");
        }
    },
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    }
});