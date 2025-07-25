// pages/presaleList/presaleList.js
const { request } = require('../../request/index.js');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    projectList: [],
    loading: false,
    loadingMore: false, // 加载更多状态
    searchKeyword: '',
    currentPage: 1,
    pageSize: 10,
    total: 0,
    hasMore: true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadPresaleList();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    // 下拉刷新1
    this.refreshList();
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    // 上拉加载更多
    if (this.data.hasMore && !this.data.loading && !this.data.loadingMore) {
      this.loadMoreData();
    }
  },

  /**
   * 加载预售证公示列表
   */
  async loadPresaleList(isLoadMore = false) {
    // 防止重复请求
    if (this.data.loading || (isLoadMore && this.data.loadingMore)) return;

    // 设置加载状态
    if (isLoadMore) {
      this.setData({ loadingMore: true });
    } else {
      this.setData({ loading: true });
    }

    try {
      const res = await request({
        url: `/res/presalepublicity/list/${this.data.currentPage}/${this.data.pageSize}`,
        method: 'GET',
        data: {
          projectName: this.data.searchKeyword || ''
        }
      });

      if (res.data.code === 0) {
        const { list = [], total = 0 } = res.data.data;

        if (isLoadMore) {
          // 加载更多，追加数据
          const newProjectList = [...this.data.projectList, ...list];
          this.setData({
            projectList: newProjectList,
            total: total,
            hasMore: newProjectList.length < total
          });
        } else {
          // 首次加载或刷新，替换数据
          this.setData({
            projectList: list,
            total: total,
            hasMore: list.length < total
          });
        }
      } else {
        console.error('获取预售证公示列表失败:', res.data.msg);
        wx.showToast({
          title: res.data.msg || '加载失败',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('加载预售证公示列表出错:', error);
      wx.showToast({
        title: '网络错误，请稍后重试',
        icon: 'none'
      });
    } finally {
      // 清除加载状态
      this.setData({
        loading: false,
        loadingMore: false
      });
      wx.stopPullDownRefresh();
    }
  },

  /**
   * 搜索输入处理
   */
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  /**
   * 执行搜索
   */
  onSearch() {
    this.setData({
      currentPage: 1,
      projectList: [],
      hasMore: true
    });
    this.loadPresaleList();
  },

  /**
   * 清空搜索
   */
  onClearSearch() {
    this.setData({
      searchKeyword: '',
      currentPage: 1,
      projectList: [],
      hasMore: true
    });
    this.loadPresaleList();
  },

  /**
   * 刷新列表
   */
  refreshList() {
    this.setData({
      currentPage: 1,
      projectList: [],
      hasMore: true
    });
    this.loadPresaleList();
  },

  /**
   * 加载更多数据
   */
  loadMoreData() {
    // 防止重复触发
    if (this.data.loadingMore || !this.data.hasMore) return;

    this.setData({
      currentPage: this.data.currentPage + 1
    });
    this.loadPresaleList(true);
  }
})