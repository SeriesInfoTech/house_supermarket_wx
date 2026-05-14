import { request } from '../../request/index.js';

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
        
        // 标记通知为已读
        this.markAsRead(data.id);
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
  },

  // 标记通知为已读
  markAsRead: async function(noticeId) {
    try {
      await request({
        method: 'PUT',
        url: `/sys/notice/mynotice/read/${noticeId}`
      });
    } catch (error) {
      console.error('标记已读失败:', error);
    }
  }
});
