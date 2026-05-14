// personal.js
import { request } from '../../request/index.js';

Page({
  data: {
    userInfo: {},
    userId: '10086753',
    memberProgress: 68,
    notificationCount: 0,
    propertyCount: 2,
    contractCount: 3
  },

  onLoad: function() {
    // 获取用户信息
    this.getUserInfo();
    
    // 获取用户数据
    this.getUserData();

    // 获取未读消息数
    this.getUnreadCount();
  },

  onShow: function() {
    // 每次页面显示时刷新未读消息数
    this.getUnreadCount();
  },

  // 获取用户信息
  getUserInfo: function() {
    const app = getApp();
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      });
    } else {
      // 等待用户信息回调
      app.userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo
        });
      };
    }
  },

  // 获取未读消息数
  getUnreadCount: async function() {
    try {
      const result = await request({
        method: 'GET',
        url: '/sys/notice/mynotice/unread'
      });

      if (result.data?.code === 0) {
        this.setData({
          notificationCount: result.data.data || 0
        });
      }
    } catch (error) {
      console.error('获取未读消息数失败:', error);
    }
  },

  // 获取用户数据
  getUserData: function() {
    // 这里应该是从服务器获取数据的逻辑
    // 现在使用模拟数据
    wx.showLoading({
      title: '加载中',
    });

    // 模拟网络请求延迟
    setTimeout(() => {
      // 假设从服务器获取到的数据
      const userData = {
        userId: '10086753',
        memberProgress: 68,
        propertyCount: 2,
        contractCount: 3
      };

      this.setData(userData);
      wx.hideLoading();
    }, 500);
  },

  // 升级会员
  upgradeMember: function() {
    wx.showModal({
      title: '升级会员',
      content: '升级会员可享受更多特权服务，是否继续？',
      success: res => {
        if (res.confirm) {
          // 跳转到会员升级页面
          wx.navigateTo({
            url: '/pages/memberUpgrade/memberUpgrade'
          });
        }
      }
    });
  },

  // 导航到我的房产
  navigateToHouses: function() {
    wx.navigateTo({
      url: '/pages/myHouses/myHouses'
    });
  },

  // 导航到证件办理
  navigateToCertificates: function() {
    wx.navigateTo({
      url: '/pages/certificates/certificates'
    });
  },

  // 导航到消息通知
  navigateToNotifications: function() {
    wx.navigateTo({
      url: '/pages/notifications/notifications'
    });
  },

  // 导航到我的收藏
  navigateToFavorites: function() {
    wx.navigateTo({
      url: '/pages/favorites/favorites'
    });
  },

  // 导航到房产备案
  navigateToPropertyRecord: function() {
    wx.navigateTo({
      url: '/pages/propertyRecord/propertyRecord'
    });
  },

  // 导航到证件办理进度
  navigateToCertificateApplication: function() {
    wx.navigateTo({
      url: '/pages/certificateApplication/certificateApplication'
    });
  },

  // 导航到合同管理
  navigateToContractManagement: function() {
    wx.navigateTo({
      url: '/pages/contractManagement/contractManagement'
    });
  },

  // 导航到咨询服务
  navigateToConsultation: function() {
    wx.navigateTo({
      url: '/pages/consultation/consultation'
    });
  },

  // 导航到个人资料
  navigateToProfile: function() {
    wx.navigateTo({
      url: '/pages/profile/profile'
    });
  },

  // 导航到账号安全
  navigateToSecurity: function() {
    wx.navigateTo({
      url: '/pages/security/security'
    });
  },

  // 导航到通知设置
  navigateToNotificationsSettings: function() {
    wx.navigateTo({
      url: '/pages/notificationSettings/notificationSettings'
    });
  },

  // 导航到帮助中心
  navigateToHelpCenter: function() {
    wx.navigateTo({
      url: '/pages/helpCenter/helpCenter'
    });
  },

  // 导航到关于我们
  navigateToAbout: function() {
    wx.navigateTo({
      url: '/pages/about/about'
    });
  },

  // 下拉刷新
  onPullDownRefresh: function() {
    // 重新获取用户数据
    this.getUserData();
    // 停止下拉刷新
    wx.stopPullDownRefresh();
  }
});