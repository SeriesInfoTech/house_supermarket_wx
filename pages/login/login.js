// pages/login/login.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    phone: '',
    code: '',
    isAgreed: false,
    counting: false,
    countDown: 60
  },
   // 处理手机号输入
   handlePhoneInput(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  // 处理验证码输入
  handleCodeInput(e) {
    this.setData({
      code: e.detail.value
    });
  },

  // 处理协议勾选
  handleAgreementChange(e) {
    this.setData({
      isAgreed: e.detail.value.length > 0
    });
  },

  // 获取验证码
  getVerifyCode() {
    // 验证手机号
    if (!/^1[3-9]\d{9}$/.test(this.data.phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    // 开始倒计时
    this.setData({ counting: true });
    this.startCountDown();

    // 调用获取验证码接口
    wx.request({
      url: 'YOUR_API_URL/sendCode',
      method: 'POST',
      data: {
        phone: this.data.phone
      },
      success: (res) => {
        if (res.data.code === 0) {
          wx.showToast({
            title: '验证码已发送',
            icon: 'success'
          });
        } else {
          wx.showToast({
            title: res.data.msg || '发送失败',
            icon: 'none'
          });
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络错误，请重试',
          icon: 'none'
        });
      }
    });
  },

  // 倒计时
  startCountDown() {
    let count = 60;
    const timer = setInterval(() => {
      count--;
      this.setData({
        countDown: count
      });
      if (count === 0) {
        clearInterval(timer);
        this.setData({
          counting: false,
          countDown: 60
        });
      }
    }, 1000);
  },

  // 处理登录
  handleLogin() {
    // 验证表单
    if (!this.data.isAgreed) {
      wx.showToast({
        title: '请先同意用户协议',
        icon: 'none'
      });
      return;
    }

    if (!this.data.phone || !this.data.code) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      });
      return;
    }

    // 获取微信code
    wx.login({
      success: (res) => {
        if (res.code) {
          // 调用登录接口
          wx.request({
            url: 'YOUR_API_URL/login',
            method: 'POST',
            data: {
              phone: this.data.phone,
              code: this.data.code,
              wxCode: res.code
            },
            success: (res) => {
              if (res.data.code === 0) {
                // 保存token
                wx.setStorageSync('token', res.data.data.token);
                wx.showToast({
                  title: '登录成功',
                  icon: 'success'
                });
                // 跳转到首页
                wx.switchTab({
                  url: '/pages/index/index'
                });
              } else {
                wx.showToast({
                  title: res.data.msg || '登录失败',
                  icon: 'none'
                });
              }
            },
            fail: () => {
              wx.showToast({
                title: '网络错误，请重试',
                icon: 'none'
              });
            }
          });
        }
      }
    });
  },

  // 显示用户协议
  showAgreement() {
    wx.navigateTo({
      url: '/pages/agreement/agreement'
    });
  },

  // 显示隐私政策
  showPrivacy() {
    wx.navigateTo({
      url: '/pages/privacy/privacy'
    });
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})