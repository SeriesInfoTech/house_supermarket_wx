// pages/map/map.js
Page({
    data: {
      longitude: 0,
      latitude: 0,
      markers: []
    },
  
    onLoad() {
      this.getUserLocation();
    },
  
    // 获取用户当前位置
    getUserLocation() {
      wx.getLocation({
        type: 'gcj02', // 坐标系类型
        success: (res) => {
          this.setData({
            longitude: res.longitude,
            latitude: res.latitude,
            markers: [{
              id: 1,
              longitude: res.longitude,
              latitude: res.latitude,
              iconPath: '/images/location.png',
              width: 30,
              height: 30,
              title: '我的位置'
            }]
          });
        },
        fail: (err) => {
          wx.showToast({ title: '获取位置失败', icon: 'none' });
        }
      });
    },
  
    // 地图点击事件
    handleMapTap(e) {
      console.log('点击坐标：', e.detail.latitude, e.detail.longitude);
    }
  });