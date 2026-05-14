Page({
  data: {
    loading: true,
    detail: null
  },

  onLoad: function(options) {
    try {
      if (options.data) {
        const data = JSON.parse(decodeURIComponent(options.data));
        this.setData({
          detail: data,
          loading: false
        });
      } else if (options.id) {
        // 如果没有data参数，尝试使用id的方式（保留兼容）
        this.setData({ loading: false });
      } else {
        this.setData({ loading: false });
      }
    } catch (error) {
      console.error('解析数据失败:', error);
      this.setData({ loading: false });
    }
  }
});
