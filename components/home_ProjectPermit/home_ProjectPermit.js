// components/home_ProjectPermit/home_ProjectPermit.js
const { request } = require('../../request/index.js');

Component({

  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    projectList: [],
    loading: false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 加载预售证公示列表
     */
    async loadPresaleList() {
      this.setData({ loading: true });

      try {
        const res = await request({
          url: `/res/presalepublicity/list/1/5`,
          method: 'GET',
        });

        if (res.data.code === 0) {
          const { list = [] } = res.data.data;
          this.setData({
            projectList: list.slice(0, 5) // 确保只取前5条
          });
        } else {
          console.error('获取预售证公示列表失败:', res.data.msg);
          wx.showToast({
            title: '加载失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('加载预售证公示列表出错:', error);
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        });
      } finally {
        this.setData({ loading: false });
      }
    },

    /**
     * 查看更多 - 跳转到完整列表页
     */
    onViewMore() {
      wx.navigateTo({
        url: '/pages/presaleList/presaleList'
      });
    }
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      // 组件实例被放到页面节点树上时执行
      this.loadPresaleList();
    }
  }
})