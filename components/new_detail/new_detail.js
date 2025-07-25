// components/new_detail/new_detail.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    // 新闻ID
    newsId: {
      type: String,
      value: ''
    },
    // 数据类别：ask(楼市资讯) 或 land(土地相关)
    dataCategory: {
      type: String,
      value: 'ask'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    newsDetail: null,
    formattedContent: '',
    loading: false,
    error: ''
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      if (this.data.newsId) {
        this.loadNewsDetail();
      }
    }
  },

  /**
   * 监听属性变化
   */
  observers: {
    'newsId, dataCategory': function(newsId, dataCategory) {
      if (newsId) {
        this.loadNewsDetail();
      }
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 加载新闻详情
     */
    async loadNewsDetail() {
      if (!this.data.newsId) {
        this.setData({
          error: '缺少新闻ID参数'
        });
        return;
      }

      this.setData({
        loading: true,
        error: ''
      });

      try {
        // 这里需要引入request方法，您可能需要根据实际项目结构调整路径
        const { request } = require('../../request/index.js');

        // 根据数据类别选择不同的API
        const { dataCategory, newsId } = this.data;
        let apiUrl;

        if (dataCategory === 'land') {
          apiUrl = `/res/land/info/getById/${newsId}`;
        } else {
          apiUrl = `/res/ask/info/getById/${newsId}`;
        }

        const res = await request({
          url: apiUrl,
          method: 'GET'
        });

        if (res.data.code === 0) {
          const newsDetail = res.data.data;
          this.setData({
            newsDetail,
            formattedContent: this.formatContent(newsDetail.content || ''),
            loading: false
          });
        } else {
          throw new Error(res.data.msg || '获取详情失败');
        }

      } catch (error) {
        console.error('加载新闻详情失败:', error);
        this.setData({
          loading: false,
          error: error.message || '网络错误，请稍后重试'
        });
      }
    },

    /**
     * 格式化内容，处理Markdown中的图片
     */
    formatContent(content) {
      if (!content) return '';

      // 处理Markdown格式的图片 ![](url) 转换为HTML
      let formattedContent = content.replace(
        /!\[.*?\]\((.*?)\)/g,
        '<img src="$1" style="max-width: 100%; height: auto; display: block; margin: 10px 0;" />'
      );

      // 处理换行
      formattedContent = formattedContent.replace(/\n/g, '<br/>');

      return formattedContent;
    },

    /**
     * 重试加载
     */
    onRetry() {
      this.loadNewsDetail();
    }
  }
})