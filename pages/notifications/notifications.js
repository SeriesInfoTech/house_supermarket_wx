import { request } from '../../request/index.js';

Page({
  data: {
    loading: false,
    list: [],
    total: 0,
    queryParams: {
      page: 1,
      limit: 10,
      orderField: '',
      order: 'desc'
    }
  },

  onLoad: function () {
    this.fetchMessages();
  },

  onShow: function () {
    // 每次页面显示时刷新消息列表
    this.fetchMessages();
  },

  // 获取消息类型文本
  getNoticeTypeText: function (type) {
    const typeMap = {
      '0': '公告通知',
      '1': '会议通知',
      '2': '其他通知',
    };
    return typeMap[String(type)] || '其他';
  },

  // 获取消息类型标签颜色
  getNoticeTypeColor: function (type) {
    const colorMap = {
      '0': 'success',
      '1': 'primary',
      '2': 'info'
    };
    return colorMap[String(type)] || 'default';
  },

  // 获取消息列表
  fetchMessages: async function () {
    this.setData({ loading: true });
    try {
      const result = await request({
        method: 'GET',
        url: '/sys/notice/mynotice/page',
        data: this.data.queryParams
      });

      if (result.data?.code === 0 && result.data.data) {
        // 预先处理每条数据，添加类型文本和颜色
        const processedList = (result.data.data.list || []).map(item => ({
          ...item,
          noticeTypeText: this.getNoticeTypeText(item.noticeType),
          noticeTypeColor: this.getNoticeTypeColor(item.noticeType)
        }));

        this.setData({
          list: processedList,
          total: result.data.data.total || 0
        });
      } else {
        this.setData({
          list: [],
          total: 0
        });
      }
    } catch (error) {
      console.error('获取消息列表失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  // 标记为已读
  markAsRead: async function (noticeId) {
    try {
      const result = await request({
        method: 'PUT',
        url: `/sys/notice/mynotice/read/${noticeId}`
      });
      return result.data?.code === 0;
    } catch (error) {
      console.error('标记已读失败:', error);
      return false;
    }
  },

  // 查看详情
  viewDetail: async function (e) {
    const { item } = e.currentTarget.dataset;

    // 如果未读，先标记为已读
    if (item.readStatus === 0) {
      const success = await this.markAsRead(item.id);
      if (success) {
        // 更新列表中的状态
        const list = this.data.list.map(i => {
          if (i.id === item.id) {
            return { ...i, readStatus: 1 };
          }
          return i;
        });
        this.setData({ list });
      }
    }

    // 跳转到详情页，直接传递数据
    wx.navigateTo({
      url: `/pages/notification-detail/notification-detail?data=${encodeURIComponent(JSON.stringify(item))}`
    });
  },

  // 下拉刷新
  onPullDownRefresh: function () {
    this.setData({
      'queryParams.page': 1
    });
    this.fetchMessages().then(() => {
      wx.stopPullDownRefresh();
    });
  },

  // 上拉加载更多
  onReachBottom: function () {
    if (this.data.list.length >= this.data.total) {
      return;
    }

    this.setData({
      'queryParams.page': this.data.queryParams.page + 1
    });
    this.loadMore();
  },

  // 加载更多
  loadMore: async function () {
    try {
      const result = await request({
        method: 'GET',
        url: '/sys/notice/mynotice/page',
        data: this.data.queryParams
      });

      if (result.data?.code === 0 && result.data.data) {
        this.setData({
          list: [...this.data.list, ...(result.data.data.list || [])]
        });
      }
    } catch (error) {
      console.error('加载更多失败:', error);
    }
  }
});
