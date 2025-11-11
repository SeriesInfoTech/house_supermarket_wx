// components/home_houseList/home_houseList.js
const { request } = require('../../request/index.js');

const CATEGORY_ENDPOINT_MAP = {
  new: "/res/projectOnSale/userPage",
  second: "/res/houseshinfo/page",
  special: "/res/estateinfo/page?special=1",
  auction: "/res/houseahinfo/page?auction=1",
  rent: "/res/leaseinfo/page",
};

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    category: { type: String, value: "new", observer: "loadData" },
    projectType: { type: Number, value: null, observer: "loadData" }, // 添加项目类型属性
  },

  /**
   * 组件的初始数据
   */
  data: {
    list: [],
    page: 1,
    pageSize: 5,
    loading: false, // 加载状态
    hasMore: true
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      this.loadData();
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 加载房源数据
     * @param {boolean} refresh - 是否为刷新操作（重置分页）
     */
    async loadData(refresh = false) {
      const category = this.data.category;

      // 重置分页信息（如果是刷新）
      if (refresh) {
        this.setData({
          page: 1,
          hasMore: true
        });
      }

      // 如果没有更多数据或正在加载，停止请求
      if (!this.data.hasMore || this.data.loading) return;

      // 设置加载状态为 true
      this.setData({ loading: true });

      try {
        const endpoint = CATEGORY_ENDPOINT_MAP[category];
        const requestData = {
          current: this.data.page,
          limit: this.data.pageSize
        };

        // 如果是新房并且指定了项目类型，则添加 projectType 参数
        if (category === 'new' && this.data.projectType !== null) {
          requestData.projectType = this.data.projectType;
        }

        const res = await request({
          url: endpoint,
          method: 'GET',
          data: requestData
        });

        // 在处理接口响应的地方添加数据转换逻辑
        if (res.data.code === 0) {
          let newList = res.data.data.list || [];

          // 处理标签数据：将逗号分隔的字符串转为数组
          newList = newList.map(item => {
            // 仅处理有projectLabel且为字符串类型的情况
            if (item.projectLabel && typeof item.projectLabel === 'string') {
              return {
                ...item,
                // 分割逗号并过滤空字符串
                projectLabel: item.projectLabel.split(',').filter(tag => tag.trim() !== '')
              };
            }
            // 对于没有标签或格式不符的情况，返回空数组避免报错
            return {
              ...item,
              projectLabel: item.projectLabel || []
            };
          });

          const total = res.data.data.total || 0;

          // 合并数据：刷新时替换，加载更多时追加
          const updatedList = refresh ? newList : [...this.data.list, ...newList];

          this.setData({
            list: updatedList,
            hasMore: this.data.page * this.data.pageSize < total,
            page: this.data.page + 1
          });
        } else {
          console.error('获取房源数据失败:', res.data.msg);
          wx.showToast({
            title: '加载失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('请求房源接口出错:', error);
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        });
      } finally {
        // 无论成功失败，都关闭加载状态
        this.setData({ loading: false });
      }
    },

    /**
     * 点击新房或特殊房源卡片
     */
    onHouseCardTap(e) {
      const { item } = e.currentTarget.dataset;

      // 根据分类决定跳转路径
      if (this.data.category === 'second') {
        wx.navigateTo({
          url: `/pages/twohand/twohand?house_id=${item.id}`
        });
      } else {
        wx.navigateTo({
          url: `/pages/house/house?house_id=${item.id}`
        });
      }
    },

    /**
     * 加载更多数据
     */
    loadMore() {
      this.loadData();
    },

    /**
     * 点击查看更多
     */
    onMore() {
      // 如果是新房分类，跳转到houseSold页面
      if (this.data.category === 'new') {
        wx.navigateTo({
          url: '/pages/houseSold/houseSold'
        });
      } else {
        // 其他分类保持原有逻辑
        this.triggerEvent("more", { category: this.data.category });
      }
    },

    /**
     * 点击二手房项
     */
    onHouseItemTap(e) {
      const { item } = e.currentTarget.dataset;
      // 跳转到二手房详情页
      wx.navigateTo({
        url: `/pages/second-house-detail/second-house-detail?id=${item.id}`
      });
    }
  }
});