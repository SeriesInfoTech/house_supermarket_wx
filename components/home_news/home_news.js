// components/home_news/home_news.js
const { request } = require('../../request/index.js');

Component({
  /**
   * 组件的属性列表
   */
  properties: {},

  /**
   * 组件的初始数据
   */
  data: {
    newsList: [], // 新闻列表
    loading: false // 加载状态
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      this.loadNewsList();
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 加载新闻列表
     */
    async loadNewsList() {
      this.setData({ loading: true });

      try {
        const res = await request({
          url: '/res/ask/info/page',
          method: 'GET',
          data: {
            page: 1,
            limit: 3, // 只获取前3条数据
            title: ''
            // 不传 typeId，获取全部类型的数据
          }
        });

        if (res.data.code === 0) {
          const { list = [] } = res.data.data;
          this.setData({
            newsList: list.slice(0, 3) // 确保只取前3条
          });
        } else {
          console.error('获取新闻列表失败:', res.data.msg);
        }
      } catch (error) {
        console.error('加载新闻列表出错:', error);
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      } finally {
        this.setData({ loading: false });
      }
    },

    /**
     * 点击新闻项
     */
    onNewsItemTap(e) {
      const { item } = e.currentTarget.dataset;

      // 跳转到新闻详情页，首页默认为楼市资讯
      wx.navigateTo({
        url: `/pages/news-detail/news-detail?id=${item.id}&category=ask`
      });
    },

    /**
     * 点击查看更多
     */
    onMoreTap() {
      // 跳转到新闻列表页
      wx.navigateTo({
        url: '/pages/news-demo/news-demo'
      });
    }
  }
})