// pages/news-demo/news-demo.js
import {request} from "../../request/index.js"
Page({

  /**
   * 页面的初始数据
   */
  data: {
    newsList: [],
    typeid: '',
    dataCategory: 'ask', // 数据来源类别：ask(楼市资讯) 或 land(土地相关)
    currentPage: 1,
    pageSize: 10,
    loading: false,
    noMore: false,
    showLoadMore: false,
    total: 0,
    // 全部模式下的状态管理
    askFinished: false, // ask数据是否已全部加载完
    landCurrentPage: 1, // land数据的当前页码
    askTotal: 0, // ask数据总数
    landTotal: 0 // land数据总数
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.initData();
  },

  /**
   * 新闻项点击事件
   */
  onNewsItemTap(e) {
    const { item } = e.detail;
    console.log('点击的新闻项：', item);

    // 跳转到详情页，传递数据类别参数
    const { dataCategory } = this.data;
    wx.navigateTo({
      url: `/pages/news-detail/news-detail?id=${item.id}&category=${dataCategory}`,
      fail: (error) => {
        console.error('跳转详情页失败:', error);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 标签页切换事件
   */
  onTabChange(e) {
    const { typeId, typeName, category, isAll } = e.detail;
    console.log('切换到标签:', typeName, 'typeId:', typeId, 'category:', category, 'isAll:', isAll);

    // 更新当前类型ID和数据来源类别
    this.setData({
      typeid: typeId,
      dataCategory: category || 'ask', // 默认为楼市资讯
      isAllCategory: isAll || false // 是否为"全部"类别
    });

    // 重新加载数据
    this.getDataList(true);
  },

  /**
   * 初始化数据
   */
  async initData() {
    // 组件会自己获取类型列表，页面初始化时获取全部类型的新闻
    this.setData({
      typeid: '', // 空字符串表示获取全部类型
      dataCategory: 'ask', // 默认显示楼市资讯
      isAllCategory: true // 初始状态为"全部"
    });
    await this.getDataList(true);
  },

  /**
   * 获取typeID
   */
  async getTypeId() {
    try {
      const res = await request({
        url: '/res/ask/type/page',
        method: 'GET'
      });
      const typeList = res.data.data.list;
      typeList.forEach(item => {
        if (item.typeName === '楼市资讯') {
          this.setData({
            typeid: item.id
          });
        }
      });
    } catch (error) {
      console.error('获取类型ID失败:', error);
      wx.showToast({
        title: '数据加载失败',
        icon: 'none'
      });
    }
  },

  /**
   * 获取楼市资讯
   * @param {boolean} isRefresh 是否为刷新操作
   */
  async getDataList(isRefresh = false) {
    if (this.data.loading) return;

    // 如果是刷新，重置分页参数
    if (isRefresh) {
      this.setData({
        currentPage: 1,
        noMore: false,
        newsList: [],
        askFinished: false,
        landCurrentPage: 1,
        askTotal: 0,
        landTotal: 0
      });
    }

    // 如果已经没有更多数据，直接返回
    if (this.data.noMore && !isRefresh) {
      return;
    }

    this.setData({
      loading: true,
      showLoadMore: true
    });

    try {
      let list = [];
      let total = 0;
      let newsList = [];

      // 如果是"全部"类别，先加载完ask数据，再加载land数据
      console.log('getDataList - isAllCategory:', this.data.isAllCategory, 'typeid:', this.data.typeid, 'askFinished:', this.data.askFinished);
      if (this.data.isAllCategory && this.data.typeid === '') {
        if (!this.data.askFinished) {
          // 先加载ask数据
          const askRes = await request({
            url: '/res/ask/info/page',
            method: 'GET',
            data: {
              page: this.data.currentPage,
              limit: this.data.pageSize,
              title: '',
              typeId: ''
            }
          });

          if (askRes.data.code === 0) {
            const askData = askRes.data.data;
            list = (askData.list || []).map(item => ({
              ...item,
              dataCategory: 'ask'
            }));

            // 更新ask总数
            if (isRefresh) {
              this.setData({ askTotal: askData.total || 0 });
            }

            // 检查ask数据是否已全部加载完
            const currentAskCount = isRefresh ? list.length : this.data.newsList.filter(item => item.dataCategory === 'ask').length + list.length;
            if (currentAskCount >= (askData.total || 0) || list.length < this.data.pageSize) {
              this.setData({
                askFinished: true,
                landCurrentPage: 1 // 重置land页码
              });
            }

            total = (askData.total || 0) + this.data.landTotal;
          }
        } else {
          // ask数据已加载完，开始加载land数据
          const landRes = await request({
            url: '/res/land/info/page',
            method: 'GET',
            data: {
              page: this.data.landCurrentPage,
              limit: this.data.pageSize,
              title: '',
              typeId: ''
            }
          });

          if (landRes.data.code === 0) {
            const landData = landRes.data.data;
            list = (landData.list || []).map(item => ({
              ...item,
              dataCategory: 'land'
            }));

            // 更新land总数
            if (this.data.landCurrentPage === 1) {
              this.setData({ landTotal: landData.total || 0 });
            }

            // 更新land页码
            this.setData({ landCurrentPage: this.data.landCurrentPage + 1 });

            total = this.data.askTotal + (landData.total || 0);
          }
        }
      } else {
        // 单一类型数据获取
        const dataCategory = this.data.dataCategory || 'ask';
        const apiUrl = dataCategory === 'land' ? '/res/land/info/page' : '/res/ask/info/page';

        const res = await request({
          url: apiUrl,
          method: 'GET',
          data: {
            page: this.data.currentPage,
            limit: this.data.pageSize,
            title: '',
            typeId: this.data.typeid
          }
        });

        if (res.data.code === 0) {
          const resData = res.data.data;
          list = (resData.list || []).map(item => ({
            ...item,
            dataCategory: dataCategory
          }));
          total = resData.total || 0;
        }
      }

      // 处理新闻列表
      if (isRefresh) {
        newsList = list;
      } else {
        newsList = [...this.data.newsList, ...list];
      }

      // 判断是否还有更多数据
      let noMore = false;
      if (this.data.isAllCategory && this.data.typeid === '') {
        // 全部模式：ask和land都加载完才算完成
        const landFinished = this.data.askFinished &&
          (this.data.landCurrentPage > 1 && list.length < this.data.pageSize);
        noMore = landFinished;
      } else {
        // 单一类型模式
        noMore = newsList.length >= total || list.length < this.data.pageSize;
      }

      this.setData({
        newsList,
        total,
        noMore,
        currentPage: this.data.isAllCategory && this.data.askFinished ?
          this.data.currentPage : this.data.currentPage + 1,
        loading: false,
        showLoadMore: newsList.length > 0
      });

    } catch (error) {
      console.error('获取楼市资讯失败:', error);
      this.setData({
        loading: false
      });
      wx.showToast({
        title: '数据加载失败',
        icon: 'none'
      });
    }
  },


  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  async onPullDownRefresh() {
    await this.getDataList(true);
    wx.stopPullDownRefresh();
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.getDataList(false);
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})
