import { request } from '../../request/index.js'

Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    }
  },
  data: {
    activeTab: 'quick',
    mobile: '',
    captcha: '',
    captchaText: '发送验证码',
    captchaDisabled: false
  },
  methods: {
    closeModal() {
      this.triggerEvent('close')
    },
    onTabTap(e) {
      const tab = e.currentTarget.dataset.tab
      this.setData({
        activeTab: tab
      })
    },
    onMobileInput(e) {
      this.setData({
        mobile: e.detail.value
      })
    },
    onCaptchaInput(e) {
      this.setData({
        captcha: e.detail.value
      })
    },
    sendCaptcha() {
      if (this.data.captchaDisabled) {
        return
      }
      const mobile = this.data.mobile
      if (!/^1[3-9]\d{9}$/.test(mobile)) {
        wx.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        })
        return
      }

      this.setData({
        captchaDisabled: true,
        captchaText: '60s后重试'
      })

      request({
        url: `/sys/wechat/mobile/captcha?mobile=${mobile}`,
        method: 'POST'
      }).then((res) => {

        if (res.data.code === 0) {
          wx.showToast({
            title: '验证码已发送',
            icon: 'success'
          })
          this.countdown()
        } else {
          wx.showToast({
            title: res.data.msg || '发送失败',
            icon: 'none'
          })
          this.setData({
            captchaDisabled: false,
            captchaText: '发送验证码'
          })
        }
      }).catch(() => {
        wx.showToast({
          title: '发送失败，请重试',
          icon: 'none'
        })
        this.setData({
          captchaDisabled: false,
          captchaText: '发送验证码'
        })
      })
    },
    countdown() {
      let count = 60
      const timer = setInterval(() => {
        count--
        if (count > 0) {
          this.setData({
            captchaText: `${count}s后重试`
          })
        } else {
          clearInterval(timer)
          this.setData({
            captchaDisabled: false,
            captchaText: '发送验证码'
          })
        }
      }, 1000)
    },
    getPhoneNumber(e) {
      // 添加日志
      console.log('getPhoneNumber errMsg:', e.detail.errMsg)
      console.log('getPhoneNumber detail:', e.detail)

      if (e.detail.errMsg === 'getPhoneNumber:ok') {
        const iv = e.detail.iv
        const encryptedData = e.detail.encryptedData

        wx.login({
          success: (res) => {
            const code = res.code
            console.log('wx.login code:', code)
            this.quickLogin(code, encryptedData, iv)
          },
          fail: (err) => {
            console.log('wx.login fail:', err)
          }
        })
      } else {
        console.log('授权失败:', e.detail.errMsg)
        wx.showToast({
          title: '请授权手机号登录',
          icon: 'none'
        })
      }
    },
    quickLogin(code, encryptedData, iv) {
      wx.showLoading({
        title: '登录中...'
      })

      request({
        url: `/sys/wechat/mobile/quick/login?code=${code}&encryptedData=${encodeURIComponent(encryptedData)}&iv=${encodeURIComponent(iv)}`,
        method: 'POST'
      }).then((res) => {
        wx.hideLoading()
        if (res.data.code === 0) {
          wx.setStorageSync('isLogin', true)
          wx.setStorageSync('token', res.data.data.access_token)
          this.triggerEvent('success')
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          })
        } else {
          wx.showToast({
            title: res.data.msg || '登录失败',
            icon: 'none'
          })
        }
      }).catch(() => {
        wx.hideLoading()
        wx.showToast({
          title: '登录失败，请重试',
          icon: 'none'
        })
      })
    },
    loginWithCaptcha() {
      const mobile = this.data.mobile
      const captcha = this.data.captcha

      if (!/^1[3-9]\d{9}$/.test(mobile)) {
        wx.showToast({
          title: '请输入正确的手机号',
          icon: 'none'
        })
        return
      }

      if (!/^\d{6}$/.test(captcha)) {
        wx.showToast({
          title: '请输入6位验证码',
          icon: 'none'
        })
        return
      }

      wx.showLoading({
        title: '登录中...'
      })

      request({
        url: `/sys/wechat/mobile/login?mobile=${mobile}&code=${captcha}`,
        method: 'POST'
      }).then((res) => {
        wx.hideLoading()
        if (res.data.code === 0) {
          wx.setStorageSync('isLogin', true)
          wx.setStorageSync('token', res.data.data.access_token)
          this.triggerEvent('success')
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          })
        } else {
          wx.showToast({
            title: res.data.msg || '登录失败',
            icon: 'none'
          })
        }
      }).catch(() => {
        wx.hideLoading()
        wx.showToast({
          title: '登录失败，请重试',
          icon: 'none'
        })
      })
    }
  }
})