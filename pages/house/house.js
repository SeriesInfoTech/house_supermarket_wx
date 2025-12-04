// pages/house/house.js
import { request } from "../../request/index";

Page({
    /**
     * 页面的初始数据
     */
    data: {
        // 基础信息
        house_id: '',
        qrCodeImage: '',
        isCollect: true,
        houseImages: [],
        baseInfo: {}, // 项目基本信息
        loupanInfo: {},
        buildingHousesInfo: {}, //楼栋下所有房源信息
        maxDisplayHouses: 50, // 限制最大显示房源数
        // 项目动态相关数据
        dynamicList: [],       // 项目动态列表
        dynamicLoading: false, // 加载状态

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
        salesInfo: {},
        renyuan: [
            // 销售人员信息从项目信息中提取
        ],
        // 项目信息--开始
        proInfo_box: {},
        proInfo: [
            { label: '项目名称：', value: 'projectName' },
            { label: '开发商：', value: 'projectCompany' },
            { label: '售楼电话：', value: 'phoneConsultation' },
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
        certificates: {
            // 建筑施工许可证
            construction: {
                list: [],
                selectedIndex: 0,
                selectedText: '请选择许可证编号',
                info: null,
                fields: [
                    { label: '许可证编号', value: 'constructionPermitNumber' },
                    { label: '项目名称', value: 'projectName' },
                    { label: '开工日期', value: 'startDate' },
                    { label: '竣工日期', value: 'completionDate' },
                    { label: '发证日期', value: 'issueDate' },
                    { label: '建设规模', value: 'constructionScale' },
                    { label: '施工单位', value: 'contractor' },
                    { label: '设计单位', value: 'designer' },
                    { label: '监管单位', value: 'supervisor' },
                    { label: '发证机关', value: 'issuingAuthority' }
                ]
            },

            // 建筑工程规划许可证
            buildingPlan: {
                list: [],
                selectedIndex: 0,
                selectedText: '请选择许可证编号',
                info: null,
                fields: [
                    { label: '许可证编号', value: 'constructionPlanPermitNumber' },
                    { label: '项目名称', value: 'projectName' },
                    { label: '单位名称', value: 'companyName' },
                    { label: '发证机关', value: 'issuingAuthority' },
                    { label: '发证日期', value: 'issueDate' },
                    { label: '用地位置', value: 'usageLocation' }
                ]
            },

            // 土地合同信息
            landContract: {
                list: [],
                selectedIndex: 0,
                selectedText: '请选择合同编号',
                info: null,
                fields: [
                    { label: '土地合同号', value: 'contractNumber' },
                    { label: '受让日期', value: 'transferDate' },
                    { label: '批准机关', value: 'approvalAuthority' },
                    { label: '使用年限', value: 'usagePeriod' },
                    { label: '土地等级', value: 'landGrade' },
                    { label: '建筑面积', value: 'constructionArea' },
                    { label: '权属来源', value: 'ownershipSource' },
                    { label: '补充协议', value: 'supplementaryAgreement' },
                    { label: '宗地号', value: 'parcelNumber' },
                    { label: '土地用途', value: 'landPurpose' },
                    { label: '宗地面积(㎡)', value: 'parcelArea' }
                ]
            },

            // 建设用地规划许可证
            landUse: {
                list: [],
                selectedIndex: 0,
                selectedText: '请选择许可证编号',
                info: null,
                fields: [
                    { label: '许可证编号', value: 'landPermitNumber' },
                    { label: '单位名称', value: 'compantName' },
                    { label: '发证机关', value: 'issuingAuthority' },
                    { label: '发证日期', value: 'issueDate' },
                    { label: '项目名称', value: 'projectName' }
                ]
            }
        },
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
        houseTypeList: [],             // 户型列表
        currentHouseTypeDetail: null,  // 当前户型详情
        activeHouseTypeId: '',         // 当前激活的户型ID
        houseTypeLoading: false,       // 加载状态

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

        // 新增筛选选项
        areas: ['全部', '90m²以下', '90-120m²', '120-140m²', '140m²以上'],  // 面积选项
        areaIndex: 0,           // 面积选中索引

        natures: ['全部', '商品', '出租', '二手'],  // 性质选项
        natureIndex: 0,         // 性质选中索引

        examples: ['全部', '样板房', '实体房'],      // 类型选项
        exampleIndex: 0,        // 类型选中索引

        states: ['全部', '在售', '已售'],            // 状态选项
        stateIndex: 0,         // 状态选中索引

        typeNames: ['全部', '一室一厅一卫', '一室一厅二卫', '一室二厅一卫', '一室二厅二卫',
            '二室一厅一卫', '二室一厅二卫', '二室二厅一卫', '二室二厅二卫',
            '三室一厅一卫', '三室一厅二卫', '三室二厅一卫', '三室二厅二卫'],  // 户型选项
        typeNameIndex: 0,      // 户型选中索引

        totalFees: ['全部', '50w以下', '50-100w', '100w-150w', '150w-200w', '200w以上'],  // 总价选项
        totalFeeIndex: 0,      // 总价选中索引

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

            console.log('获取楼栋列表接口返回:', res.data);

            // 根据接口文档，正确处理响应数据
            const buildings = res.data.data?.list || [];
            console.log('处理后的楼栋列表:', buildings);

            // 建立楼栋ID到数据键的映射
            const buildingKeyMap = {};
            buildings.forEach((building, index) => {
                // 修复：需要确认数据键的生成规则
                // 从日志看，索引1对应键"2"，所以应该是 index + 1
                buildingKeyMap[building.id] = (index + 1).toString();
            });

            console.log('创建的楼栋映射关系:', buildingKeyMap);

            this.setData({
                buildings: buildings,
                buildingIndex: buildings.length > 0 ? 0 : -1,
                buildingKeyMap: buildingKeyMap // 保存映射关系
            });

            // 初始化默认选中第一个楼栋
            if (buildings.length > 0) {
                const firstBuilding = buildings[0];
                console.log('选中第一个楼栋:', firstBuilding);
                this.getUnitList(firstBuilding.id);
            } else {
                // 如果没有楼栋数据，重置相关状态
                this.setData({
                    units: [{ unitNum: '全部' }],
                    unitIndex: 0,
                    floors: ['全部'],
                    floorIndex: 0,
                    FloorInfo: {},
                    showNoDataHint: true
                });
            }
        } catch (error) {
            console.log('获取楼栋列表失败:', error);
            this.setData({
                buildings: [],
                buildingIndex: -1,
                units: [{ unitNum: '全部' }],
                unitIndex: 0,
                floors: ['全部'],
                floorIndex: 0,
                FloorInfo: {},
                showNoDataHint: true,
                buildingKeyMap: {} // 确保映射关系也被重置
            });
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

            console.log('获取单元列表接口返回:', res.data);

            // 根据接口文档，正确处理分页响应数据
            const units = res.data.data?.list || [];
            console.log('处理后的单元列表:', units);

            this.setData({
                units: [{ unitNum: '全部' }, ...units],
                unitIndex: 0 // 重置为"全部"
            });

            // 获取单元后，更新楼层选项
            this.updateFloorOptions(units);
        } catch (error) {
            console.log('获取单元列表失败:', error);
            this.setData({
                units: [{ unitNum: '全部' }, ...units],
                unitIndex: 0
            });
        }
    },

    /**
     * 更新楼层选项
     */
    updateFloorOptions(units) {
        // 如果没有单元数据，重置楼层选项
        if (!units || units.length === 0) {
            this.setData({
                floors: ['全部'],
                floorIndex: 0
            });
            return;
        }

        // 这里可以根据实际需求获取楼层信息
        // 暂时设置默认楼层选项
        this.setData({
            floors: ['全部'],
            floorIndex: 0
        });
    },


    /**
    * 楼栋变化处理
    */
    handleBuildingChange(e) {
        const index = parseInt(e.detail.value);
        console.log('楼栋变化，索引:', index);

        this.setData({
            buildingIndex: index,
            unitIndex: 0 // 重置单元选择为"全部"
        });

        const selectedBuilding = this.data.buildings[index];
        if (selectedBuilding) {
            console.log('选中楼栋:', selectedBuilding);
            // 获取新楼栋的单元列表
            this.getUnitList(selectedBuilding.id).then(() => {
                // 获取新楼栋的房源信息
                this.getBuildingHousesInfo(selectedBuilding.id).then(() => {
                    // 等待数据加载完成后再执行筛选
                    setTimeout(() => {
                        this.loadMoreFloors();
                    }, 300);
                });
            });
        } else {
            this.loadMoreFloors();
        }
    },

    /**
     * 单元变化处理
     */
    handleUnitChange(e) {
        const index = parseInt(e.detail.value);
        console.log('单元变化，索引:', index);

        this.setData({
            unitIndex: index
        });

        // 延迟执行，确保数据更新完成
        setTimeout(() => {
            this.loadMoreFloors();
        }, 100);
    },

    // 筛选并返回当前符合条件的数据
    filterFloorData() {
        const {
            unitIndex,
            units,
            allFloorData
        } = this.data;

        // 使用 allFloorData 作为数据源
        const sourceData = allFloorData || {};

        // 如果没有数据，返回空对象
        if (!sourceData || typeof sourceData !== 'object' || Object.keys(sourceData).length === 0) {
            console.warn('filterFloorData: sourceData is empty or not an object');
            return {};
        }

        let filteredData = {};

        // 遍历所有单元数据
        for (const unitKey in sourceData) {
            const unit = sourceData[unitKey];

            // 如果选择了特定单元且不匹配，跳过
            if (unitIndex > 0 && units[unitIndex]) {
                if (unitKey !== units[unitIndex].unitNum.toString()) {
                    console.log(`跳过单元 ${unitKey}，不匹配选择的单元 ${units[unitIndex].unitNum}`);
                    continue;
                }
            }

            if (!unit || typeof unit !== 'object') {
                console.warn(`单元 ${unitKey} 数据无效`);
                continue;
            }

            // 如果该单元有数据，添加到结果中
            filteredData[unitKey] = unit;
        }

        console.log('筛选后的数据:', filteredData);
        return filteredData;
    },

    // 分页加载逻辑
    loadMoreFloors() {
        console.log('loadMoreFloors 开始执行');
        console.log('当前筛选条件:', {
            buildingIndex: this.data.buildingIndex,
            unitIndex: this.data.unitIndex
        });

        // 重置分页状态
        this.setData({
            pageNum: 1,
            loadedAll: false
        });

        // 获取过滤后的数据
        const filteredData = this.filterFloorData();
        console.log('过滤后的数据:', filteredData);
        console.log('过滤后数据的键:', Object.keys(filteredData));

        // 如果没有过滤后的数据，显示无数据提示
        if (!filteredData || Object.keys(filteredData).length === 0) {
            console.log('没有符合条件的数据，显示无数据提示');
            this.setData({
                FloorInfo: {},
                showNoDataHint: true
            });
            return;
        }

        // 直接使用筛选后的数据
        this.setData({
            FloorInfo: filteredData,
            showNoDataHint: false
        });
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

    // 获取咨询电话数据
    async getUserPageInfo() {
        try {
            const res = await request({
                url: '/res/projectOnSale/userPage',
                method: 'GET',
                data: {
                    // 如果需要传递参数，可以在这里添加
                    id: this.house_id // 或者其他需要的参数
                }
            });

            if (res.data.code === 0) {
                // 假设返回的数据结构中包含列表
                const list = res.data.data?.list || [];
                // 找到当前楼盘的数据
                const currentHouse = list.find(item => item.id == this.house_id);

                if (currentHouse) {
                    this.setData({
                        phoneConsultation: currentHouse.phoneConsultation || '暂无',
                        salesInfo: {
                            ...this.data.salesInfo,
                            phoneConsultation: currentHouse.phoneConsultation || '暂无'
                        }
                    });
                }
            }
        } catch (error) {
            console.log('获取用户页面信息失败:', error);
        }
    },
    // 获取二维码的方法
    async getQrCode() {
        try {
            // 构造二维码图片的URL
            const qrCodeUrl = `http://10.104.0.106:18040/res/sema/code/generate/1/${this.house_id}`;
            // const qrCodeUrl = `http://10.102.197.97:8080/res/sema/code/generate/1/${this.house_id}`;

            // 使用setData更新页面数据
            this.setData({
                qrCodeImage: qrCodeUrl
            });

            console.log('二维码URL:', qrCodeUrl);
        } catch (error) {
            console.log('获取二维码失败:', error);
        }
    },


    /**
     * 获取楼栋下所有房源信息
     */
    async getBuildingHousesInfo(buildingId = null) {
        const targetBuildingId = buildingId || this.data.LP_id;

        if (!targetBuildingId) {
            console.log('未获取到楼栋ID，无法获取楼栋房源信息');
            return;
        }

        wx.showLoading({
            title: '加载中...',
            mask: true
        });

        try {
            const res = await request({
                url: `/res/areabuilding/getBuildingById/${targetBuildingId}`,
                method: 'GET'
            });

            console.log('获取楼栋房源信息接口返回:', res.data);

            if (res.data.code === 0 && res.data.data) {
                // 直接使用返回的数据
                const rawData = res.data.data;
                console.log('原始房源数据:', rawData);

                // 检查数据结构
                if (typeof rawData === 'object' && rawData !== null) {
                    this.setData({
                        buildingHousesInfo: rawData,
                        allFloorData: rawData,
                        FloorInfo: rawData,
                        showNoDataHint: Object.keys(rawData).length === 0
                    });
                } else {
                    console.warn('房源数据格式不正确:', rawData);
                    this.setData({
                        buildingHousesInfo: {},
                        allFloorData: {},
                        FloorInfo: {},
                        showNoDataHint: true
                    });
                }
            } else {
                console.warn('获取楼栋房源信息失败:', res.data.msg);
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

    /**
     * 验证楼栋映射关系
     */
    validateBuildingKeyMap() {
        const { buildings, buildingKeyMap, allFloorData } = this.data;

        console.log('验证楼栋映射关系:');
        console.log('楼栋列表:', buildings);
        console.log('映射关系:', buildingKeyMap);
        console.log('房源数据键:', Object.keys(allFloorData));

        // 检查每个楼栋的映射是否正确
        buildings.forEach((building, index) => {
            const expectedKey = (index + 1).toString();
            const mappedKey = buildingKeyMap[building.id];
            const actualKey = Object.keys(allFloorData).find(key => {
                // 检查这个键对应的楼栋是否匹配
                const buildingData = allFloorData[key];
                // 这里需要根据实际数据结构来判断
                return buildingData && typeof buildingData === 'object';
            });

            console.log(`楼栋 ${index + 1}:`, {
                id: building.id,
                presaleNum: building.presaleNum,
                expectedKey,
                mappedKey,
                actualKey
            });
        });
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

    // 过滤单个房源
    filterHouses(houses, filter) {
        // 确保 houses 是数组
        if (!Array.isArray(houses)) {
            console.warn('filterHouses: houses is not an array', houses);
            return [];
        }

        return houses.filter(house => {
            // 状态筛选
            if (filter.state && filter.state !== '全部') {
                const stateText = this.getStateText(house.state);
                if (stateText !== filter.state) return false;
            }

            // 性质筛选
            if (filter.nature && filter.nature !== '全部') {
                const natureText = this.getNatureText(house.nature);
                if (natureText !== filter.nature) return false;
            }

            // 类型筛选
            if (filter.example && filter.example !== '全部') {
                const exampleText = this.getExampleText(house.example);
                if (exampleText !== filter.example) return false;
            }

            // 户型筛选
            if (filter.typeName && filter.typeName !== '全部') {
                if (house.typeName !== filter.typeName) return false;
            }

            // 面积筛选
            if (filter.areaRange && filter.areaRange !== '全部' && house.totalArea) {
                const area = parseFloat(house.totalArea);
                if (isNaN(area)) return false;

                switch (filter.areaRange) {
                    case '90m²以下': if (area >= 90) return false; break;
                    case '90-120m²': if (area < 90 || area >= 120) return false; break;
                    case '120-140m²': if (area < 120 || area >= 140) return false; break;
                    case '140m²以上': if (area < 140) return false; break;
                }
            }

            // 总价筛选
            if (filter.totalFeeRange && filter.totalFeeRange !== '全部' && house.totalFee) {
                const totalFee = parseFloat(house.totalFee);
                if (isNaN(totalFee)) return false;

                switch (filter.totalFeeRange) {
                    case '50w以下': if (totalFee >= 50) return false; break;
                    case '50-100w': if (totalFee < 50 || totalFee >= 100) return false; break;
                    case '100w-150w': if (totalFee < 100 || totalFee >= 150) return false; break;
                    case '150w-200w': if (totalFee < 150 || totalFee >= 200) return false; break;
                    case '200w以上': if (totalFee < 200) return false; break;
                }
            }

            return true;
        }).slice(0, this.data.maxDisplayHouses);
    },
    /**
     * 处理楼栋房源数据结构
     */
    processBuildingHousesData(data) {
        console.log('processBuildingHousesData 输入数据:', data);

        if (!data || typeof data !== 'object') {
            console.warn('processBuildingHousesData: data is not a valid object');
            return {};
        }

        // 如果数据已经是正确的格式，直接返回
        if (this.isValidBuildingData(data)) {
            console.log('数据格式正确，直接返回');
            return data;
        }

        // 否则尝试转换数据格式
        let result = {};

        try {
            Object.keys(data).forEach(buildingKey => {
                const building = data[buildingKey];
                if (building && typeof building === 'object') {
                    result[buildingKey] = {};

                    Object.keys(building).forEach(unitKey => {
                        const unit = building[unitKey];
                        if (unit && typeof unit === 'object') {
                            result[buildingKey][unitKey] = {};

                            Object.keys(unit).forEach(floorKey => {
                                const floor = unit[floorKey];
                                // 确保楼层是数组
                                if (Array.isArray(floor)) {
                                    result[buildingKey][unitKey][floorKey] = floor;
                                } else {
                                    console.warn(`楼层 ${floorKey} 数据不是数组:`, floor);
                                    result[buildingKey][unitKey][floorKey] = [];
                                }
                            });
                        }
                    });
                }
            });
        } catch (error) {
            console.error('processBuildingHousesData 处理数据时出错:', error);
            return {};
        }

        console.log('processBuildingHousesData 输出数据:', result);
        return result;
    },

    /**
     * 检查楼栋数据是否为有效格式
     */
    isValidBuildingData(data) {
        if (!data || typeof data !== 'object') return false;

        for (const buildingKey in data) {
            const building = data[buildingKey];
            if (!building || typeof building !== 'object') return false;

            for (const unitKey in building) {
                const unit = building[unitKey];
                if (!unit || typeof unit !== 'object') return false;

                for (const floorKey in unit) {
                    const floor = unit[floorKey];
                    if (!Array.isArray(floor)) return false;
                }
            }
        }

        return true;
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

    // 获取状态文本
    getStateText(state) {
        return state === 0 ? '在售' :
            state === 1 ? '已售' : '其他';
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
    // ==================== 销售信息相关方法 ====================
    async getCompanyInfo() {
        try {
            const res = await request({
                url: `/res/projectOnSale/${this.house_id}`,
                method: 'GET'
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    companyInfo: res.data.data,
                    // 确保销售信息中的电话也同步更新
                    salesInfo: {
                        ...this.data.salesInfo,
                        phoneConsultation: res.data.data.phoneConsultation || '暂无'
                    }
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

    // ==================== 项目动态相关方法 ====================
    /**
     * 获取项目动态信息
     */
    async getProjectDynamic() {
        this.setData({
            dynamicLoading: true
        });

        try {
            const res = await request({
                url: '/res/projectActivity/page',
                method: 'GET',
                data: {
                    projectId: this.house_id,
                    pageNum: 1,
                    pageSize: 50
                }
            });

            if (res.data?.code === 0 && res.data?.data?.list) {
                // 按创建时间降序排列
                const sortedList = res.data.data.list.sort((a, b) => {
                    return new Date(b.createDate) - new Date(a.createDate);
                });

                this.setData({
                    dynamicList: sortedList
                });
            } else {
                this.setData({
                    dynamicList: []
                });
            }
        } catch (error) {
            console.error('获取项目动态失败:', error);
            this.setData({
                dynamicList: []
            });
        } finally {
            this.setData({
                dynamicLoading: false
            });
        }
    },
    /**
     * 格式化日期
     */
    formatDate(dateString, type) {
        if (!dateString) return '';

        const date = new Date(dateString);
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const year = date.getFullYear();

        if (type === 'month') {
            return `${month}-${day}`;
        } else if (type === 'year') {
            return year;
        }

        return `${year}-${month}-${day}`;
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
                    proInfo_box: res.data.data,
                    // 同时更新销售信息中的电话字段
                    salesInfo: {
                        ...this.data.salesInfo,
                        phoneConsultation: res.data.data.phoneConsultation || '暂无'
                    }
                });
            }
        } catch (error) {
            console.log(error);
        }
    },

    // ==================== 证书信息相关方法 ====================
    /**
     * 获取所有证书信息
     */
    async getCertificates() {
        try {
            // 并行获取所有证书信息
            await Promise.all([
                this.getConstructionPermits(),
                this.getBuildingPlanPermits(),
                this.getLandContracts(),
                this.getLandUsePermits()
            ]);
        } catch (error) {
            console.log('获取证书信息失败:', error);
        }
    },

    /**
 * 获取建筑施工许可证
 */
    async getConstructionPermits() {
        try {
            const res = await request({
                url: '/res/projectBuildingCstPermit/getIdAndNumByProjectId',
                method: 'GET',
                data: {
                    projectId: this.house_id
                }
            });

            const list = res.data.data || [];
            this.setData({
                'certificates.construction.list': list
            });

            // 如果有数据，默认选择第一条并获取详情
            if (list.length > 0) {
                const firstId = list[0].id;
                this.setData({
                    'certificates.construction.selectedIndex': 0,
                    'certificates.construction.selectedText': list[0].constructionPermitNumber
                });
                await this.getConstructionPermitDetail(firstId);
            }
        } catch (error) {
            console.log('获取建筑施工许可证失败:', error);
        }
    },

    /**
     * 获取建筑工程规划许可证
     */
    async getBuildingPlanPermits() {
        try {
            const res = await request({
                url: '/res/projectBuildingPlanPermit/getIdAndNumByProjectId',
                method: 'GET',
                data: {
                    projectId: this.house_id
                }
            });

            const list = res.data.data || [];
            this.setData({
                'certificates.buildingPlan.list': list
            });

            // 如果有数据，默认选择第一条并获取详情
            if (list.length > 0) {
                const firstId = list[0].id;
                this.setData({
                    'certificates.buildingPlan.selectedIndex': 0,
                    'certificates.buildingPlan.selectedText': list[0].constructionPlanPermitNumber
                });
                await this.getBuildingPlanPermitDetail(firstId);
            }
        } catch (error) {
            console.log('获取建筑工程规划许可证失败:', error);
        }
    },

    /**
     * 获取土地合同信息
     */
    async getLandContracts() {
        try {
            const res = await request({
                url: '/res/landContractInfo/getIdAndNumByProjectId',
                method: 'GET',
                data: {
                    projectId: this.house_id
                }
            });

            const list = res.data.data || [];
            this.setData({
                'certificates.landContract.list': list
            });

            // 如果有数据，默认选择第一条并获取详情
            if (list.length > 0) {
                const firstId = list[0].id;
                this.setData({
                    'certificates.landContract.selectedIndex': 0,
                    'certificates.landContract.selectedText': list[0].contractNumber
                });
                await this.getLandContractDetail(firstId);
            }
        } catch (error) {
            console.log('获取土地合同信息失败:', error);
        }
    },

    /**
     * 获取建设用地规划许可证
     */
    async getLandUsePermits() {
        try {
            const res = await request({
                url: '/res/projectLandUsePermit/getIdAndNumByProjectId',
                method: 'GET',
                data: {
                    projectId: this.house_id
                }
            });

            const list = res.data.data || [];
            this.setData({
                'certificates.landUse.list': list
            });

            // 如果有数据，默认选择第一条并获取详情
            if (list.length > 0) {
                const firstId = list[0].id;
                this.setData({
                    'certificates.landUse.selectedIndex': 0,
                    'certificates.landUse.selectedText': list[0].landPermitNumber
                });
                await this.getLandUsePermitDetail(firstId);
            }
        } catch (error) {
            console.log('获取建设用地规划许可证失败:', error);
        }
    },

    /**
     * 建筑施工许可证选择变化
     */
    onConstructionChange(e) {
        const index = e.detail.value;
        const list = this.data.certificates.construction.list;
        if (list && list[index]) {
            const id = list[index].id;
            this.setData({
                'certificates.construction.selectedIndex': index,
                'certificates.construction.selectedText': list[index].constructionPermitNumber
            });
            this.getConstructionPermitDetail(id);
        }
    },

    /**
     * 建筑工程规划许可证选择变化
     */
    onBuildingPlanChange(e) {
        const index = e.detail.value;
        const list = this.data.certificates.buildingPlan.list;
        if (list && list[index]) {
            const id = list[index].id;
            this.setData({
                'certificates.buildingPlan.selectedIndex': index,
                'certificates.buildingPlan.selectedText': list[index].constructionPlanPermitNumber
            });
            this.getBuildingPlanPermitDetail(id);
        }
    },

    /**
     * 土地合同信息选择变化
     */
    onLandContractChange(e) {
        const index = e.detail.value;
        const list = this.data.certificates.landContract.list;
        if (list && list[index]) {
            const id = list[index].id;
            this.setData({
                'certificates.landContract.selectedIndex': index,
                'certificates.landContract.selectedText': list[index].contractNumber
            });
            this.getLandContractDetail(id);
        }
    },

    /**
     * 建设用地规划许可证选择变化
     */
    onLandUseChange(e) {
        const index = e.detail.value;
        const list = this.data.certificates.landUse.list;
        if (list && list[index]) {
            const id = list[index].id;
            this.setData({
                'certificates.landUse.selectedIndex': index,
                'certificates.landUse.selectedText': list[index].landPermitNumber
            });
            this.getLandUsePermitDetail(id);
        }
    },
    /**
 * 获取建筑施工许可证详情
 */
    async getConstructionPermitDetail(id) {
        try {
            const res = await request({
                url: `/res/projectBuildingCstPermit/${id}`,
                method: 'GET'
            });

            this.setData({
                'certificates.construction.info': res.data.data
            });
        } catch (error) {
            console.log('获取建筑施工许可证详情失败:', error);
        }
    },

    /**
     * 获取建筑工程规划许可证详情
     */
    async getBuildingPlanPermitDetail(id) {
        try {
            const res = await request({
                url: `/res/projectBuildingPlanPermit/${id}`,
                method: 'GET'
            });

            this.setData({
                'certificates.buildingPlan.info': res.data.data
            });
        } catch (error) {
            console.log('获取建筑工程规划许可证详情失败:', error);
        }
    },

    /**
     * 获取土地合同信息详情
     */
    async getLandContractDetail(id) {
        try {
            const res = await request({
                url: `/res/landContractInfo/${id}`,
                method: 'GET'
            });

            this.setData({
                'certificates.landContract.info': res.data.data
            });
        } catch (error) {
            console.log('获取土地合同信息详情失败:', error);
        }
    },

    /**
     * 获取建设用地规划许可证详情
     */
    async getLandUsePermitDetail(id) {
        try {
            const res = await request({
                url: `/res/projectLandUsePermit/${id}`,
                method: 'GET'
            });

            this.setData({
                'certificates.landUse.info': res.data.data
            });
        } catch (error) {
            console.log('获取建设用地规划许可证详情失败:', error);
        }
    },
    // ==================== 户型图相关方法 ====================
    /**
     * 获取户型列表
     */
    async getHouseTypeList() {
        try {
            this.setData({
                houseTypeLoading: true
            });

            const res = await request({
                url: `/res/areaplottype/TypeidAndName/${this.house_id}`,
                method: 'GET',
            });

            if (res.data.code === 0 && res.data.data) {
                let houseTypeList = [];

                // 确保数据是数组类型
                const data = res.data.data;
                if (Array.isArray(data)) {
                    houseTypeList = data;
                } else if (data && typeof data === 'object') {
                    // 如果返回的是单个对象，包装成数组
                    houseTypeList = [data];
                } else {
                    houseTypeList = [];
                }

                this.setData({
                    houseTypeList: houseTypeList
                });

                // 如果有数据，默认选中第一个
                if (houseTypeList.length > 0) {
                    const firstTypeId = String(houseTypeList[0].id);
                    this.setData({
                        activeHouseTypeId: firstTypeId
                    });
                    // 获取第一个户型的详情
                    await this.getHouseTypeDetail(firstTypeId);
                }
            } else {
                this.setData({
                    houseTypeList: []
                });
            }
        } catch (error) {
            console.error('获取户型列表失败:', error);
            this.setData({
                houseTypeList: []
            });
        } finally {
            this.setData({
                houseTypeLoading: false
            });
        }
    },

    /**
     * 获取户型详情
     */
    async getHouseTypeDetail(typeId) {
        try {
            this.setData({
                houseTypeLoading: true
            });

            const res = await request({
                url: `/res/areaplottype/${typeId}`,
                method: 'GET',
            });

            if (res.data.code === 0 && res.data.data) {
                this.setData({
                    currentHouseTypeDetail: res.data.data
                });
            } else {
                this.setData({
                    currentHouseTypeDetail: null
                });
            }
        } catch (error) {
            console.error('获取户型详情失败:', error);
            this.setData({
                currentHouseTypeDetail: null
            });
        } finally {
            this.setData({
                houseTypeLoading: false
            });
        }
    },

    /**
     * 处理户型切换
     */
    onHouseTypeChange(e) {
        const index = e.detail.current;
        const houseTypeList = this.data.houseTypeList;

        if (houseTypeList && houseTypeList[index]) {
            const typeId = String(houseTypeList[index].id);
            this.setData({
                activeHouseTypeId: typeId
            });
            this.getHouseTypeDetail(typeId);
        }
    },

    /**
     * 格式化房间信息
     */
    formatRoomInfo(item) {
        if (!item) return '户型信息';

        const parts = [];
        if (item.roomNum !== undefined && item.roomNum !== null) parts.push(`${item.roomNum}室`);
        if (item.hallNum !== undefined && item.hallNum !== null) parts.push(`${item.hallNum}厅`);
        if (item.kitchenNum !== undefined && item.kitchenNum !== null) parts.push(`${item.kitchenNum}厨`);
        if (item.bathroomNum !== undefined && item.bathroomNum !== null) parts.push(`${item.bathroomNum}卫`);
        return parts.length > 0 ? parts.join('') : '户型信息';
    },
    /**
 * 切换户型
 */
    switchHouseType(e) {
        const typeId = e.currentTarget.dataset.id;
        if (typeId) {
            this.setData({
                activeHouseTypeId: typeId  // 保持为数字或字符串都可以
            });
            this.getHouseTypeDetail(String(typeId));  // 确保传给API的是字符串
        }
    },

    /**
     * 预览户型图片
     */
    previewHouseImage(e) {
        const url = e.currentTarget.dataset.url;
        if (url) {
            wx.previewImage({
                urls: [url]
            });
        }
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
            this.getCertificates(),
            this.getHouseTypeList(),
            this.getScreedInfo(),
            this.getProInfo(),
            this.getLoupanInfo(),
            this.getBuildingList(),
            this.getUserPageInfo(),
            this.getQrCode(),
            this.getProjectDynamic()
        ]).catch(error => {
            console.error("部分数据获取失败:", error);
        });

        // 最后获取楼栋房源信息
        if (this.data.LP_id) {
            await this.getBuildingHousesInfo();
        } else {
            console.log("未获取到楼盘ID，无法获取楼栋房源信息");
        }

        // 添加调试信息
        console.log('页面加载完成，当前数据状态:', {
            buildings: this.data.buildings,
            buildingKeyMap: this.data.buildingKeyMap,
            allFloorData: this.data.allFloorData
        });
    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    }
});
