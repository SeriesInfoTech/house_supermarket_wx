// pages/login/login.js
import request from '../../utils/request.js'
import {baseUrl} from '../../request/index'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    activeTab: 'login',
    // 登录表单数据
    loginForm: {
      username: '',
      password: '',
      captcha: '',
      uuid: ''
    },
    // 注册表单数据
    registerForm: {
      username: '',
      password: '',
      confirmPassword: '',
      realName: '',
      email: '',
      mobile: '',
      captcha: ''
    },
    // 验证码图片URL
    verifyCodeUrl: '',
    // 表单验证错误信息
    loginErrors: {
      username: '',
      password: '',
      captcha: ''
    },
    registerErrors: {
      username: '',
      password: '',
      confirmPassword: '',
      realName: '',
      email: '',
      mobile: '',
      captcha: ''
    }
  },
   // 切换登录/注册标签
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab
    })
  },

  // 处理输入框获取焦点
  handleFocus(e) {
    const { field, form } = e.currentTarget.dataset
    this.clearError(form, field)
  },

  // 处理输入框内容变化
  handleInput(e) {
    const { field, form } = e.currentTarget.dataset
    const value = e.detail.value
    this.setData({
      [`${form}.${field}`]: value
    })
  },

  // 刷新验证码
  refreshVerifyCode() {
    const uuid = Date.now().toString()
    this.setData({
      'loginForm.uuid': uuid,
      'registerForm.uuid': uuid,
      verifyCodeUrl: `${baseUrl}/sys/auth/captcha?uuid=${uuid}`
    })
  },

  // 验证登录表单
  validateLoginForm() {
    const { username, password, captcha } = this.data.loginForm
    let isValid = true
    const errors = {}

    if (!username) {
      errors.username = '请输入用户名'
      isValid = false
    } else if (username.length < 2 || username.length > 20) {
      errors.username = '用户名长度在2到20个字符'
      isValid = false
    }

    if (!password) {
      errors.password = '请输入密码'
      isValid = false
    } else if (password.length < 6 || password.length > 20) {
      errors.password = '密码长度在6到20个字符'
      isValid = false
    }

    if (!captcha) {
      errors.captcha = '请输入验证码'
      isValid = false
    } else if (captcha.length !== 5) {
      errors.captcha = '验证码长度为5位'
      isValid = false
    }

    this.setData({ loginErrors: errors })
    return isValid
  },

  // 验证注册表单
  validateRegisterForm() {
    const { username, password, confirmPassword, realName, email, mobile, captcha } = this.data.registerForm
    let isValid = true
    const errors = {}

    // 验证用户名
    if (!username) {
      errors.username = '请输入用户名'
      isValid = false
    } else if (username.length < 2 || username.length > 20) {
      errors.username = '用户名长度在2到20个字符'
      isValid = false
    }

    // 验证密码
    if (!password) {
      errors.password = '请输入密码'
      isValid = false
    } else if (password.length < 6 || password.length > 20) {
      errors.password = '密码长度在6到20个字符'
      isValid = false
    }

    // 验证确认密码
    if (!confirmPassword) {
      errors.confirmPassword = '请确认密码'
      isValid = false
    } else if (confirmPassword !== password) {
      errors.confirmPassword = '两次输入的密码不一致'
      isValid = false
    }

    // 验证昵称
    if (!realName) {
      errors.realName = '请输入昵称'
      isValid = false
    } else if (realName.length < 2 || realName.length > 20) {
      errors.realName = '昵称长度在2到20个字符'
      isValid = false
    }

    // 验证邮箱
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    if (!email) {
      errors.email = '请输入邮箱'
      isValid = false
    } else if (!emailRegex.test(email)) {
      errors.email = '请输入正确的邮箱格式'
      isValid = false
    }

    // 验证手机号
    const mobileRegex = /^1[3-9]\d{9}$/
    if (!mobile) {
      errors.mobile = '请输入手机号'
      isValid = false
    } else if (!mobileRegex.test(mobile)) {
      errors.mobile = '请输入正确的手机号格式'
      isValid = false
    }

    // 验证验证码
    if (!captcha) {
      errors.captcha = '请输入验证码'
      isValid = false
    } else if (captcha.length !== 5) {
      errors.captcha = '验证码长度为5位'
      isValid = false
    }

    this.setData({ registerErrors: errors })
    return isValid
  },

  // 清除指定字段的错误信息
  clearError(form, field) {
    this.setData({
      [`${form}Errors.${field}`]: ''
    })
  },

  // 处理登录
  async handleLogin() {
    console.log(this.data.loginForm);
    if (!this.validateLoginForm()) return
    
    try {
      wx.showLoading({
        title: '登录中...',
        mask: true
      })
      
      const res = await request('/sys/auth/login',this.data.loginForm,'POST')
      
      wx.hideLoading()
      
      if (!res || !res.data) {
        throw new Error('服务器返回数据异常')
      }
      
      console.log('登录响应:', res.data)
      
      if (res.data.code === 0) {
        // 登录成功
        wx.showToast({
          title: '登录成功',
          icon: 'success'
        })
        // 保存token
        wx.setStorageSync('token', res.data.data.access_token)
        // 跳转到首页
        wx.switchTab({
          url: '/pages/home/home'
        })
      } else {
        // 登录失败
        wx.showToast({
          title: res.data.msg || '用户名或密码错误',
          icon: 'none'
        })
        this.refreshVerifyCode()
      }
    } catch (error) {
      wx.hideLoading()
      console.error('登录失败:', error)
      wx.showToast({
        title: error.message || '登录失败，请重试',
        icon: 'none'
      })
      this.refreshVerifyCode()
    }
  },

  // 处理注册
  handleRegister() {
    if (!this.validateRegisterForm()) return

    const { username, password, realName, email, mobile, captcha, uuid } = this.data.registerForm
    
    wx.request({
      url: `${app.globalData.baseUrl}/sys/user/register`,
      method: 'POST',
      data: {
        username,
        password,
        realName,
        email,
        mobile,
        uuid,
        captcha,
        deptId: '1067246875800000064',
        deptName: '市场部',
        roleIdList: ['1916895288706293761'],
        postIdList: ['1341597192832811009'],
        gender: 2,
        status: 1
      },
      success: (res) => {
        if (res.data.code === 0) {
          // 注册成功
          wx.showToast({
            title: '注册成功，请登录',
            icon: 'success'
          })
          // 切换到登录标签
          this.setData({
            activeTab: 'login',
            registerForm: {
              username: '',
              password: '',
              confirmPassword: '',
              realName: '',
              email: '',
              mobile: '',
              captcha: ''
            }
          })
          this.refreshVerifyCode()
        } else {
          // 注册失败
          wx.showToast({
            title: res.data.msg || '注册失败',
            icon: 'none'
          })
          this.refreshVerifyCode()
        }
      },
      fail: () => {
        wx.showToast({
          title: '注册失败，请重试',
          icon: 'none'
        })
        this.refreshVerifyCode()
      }
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.refreshVerifyCode()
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