Page({
    data: {
        isAtMyLocation: false,  // 是否在当前位置
        isAtDestination: false, // 是否在目的地
        longitude: 0,  // 初始经度
        latitude: 0,   // 初始纬度
        house_id:'',
        markers: [
            {
                id: 1,
                longitude: 116.404,  // 目标用户经度（示例坐标：天安门）
                latitude: 39.915,    // 目标用户纬度
                iconPath: "/images/marker.png",  // 标记图标路径
                width: 30,
                height: 30,
                callout: {
                    content: "目的地",
                    color: "#ffffff",
                    bgColor: "#1296db",
                    padding: 5,
                    borderRadius: 10,
                    display: "ALWAYS"
                }  // 常显标注
            }
        ]
    },

    onLoad(options) {
        this.house_id = options.house_id
        // 初始化获取当前位置
        this.getMyLocation();
    },

    // 获取当前位置
    getMyLocation() {
        wx.getLocation({
            type: 'gcj02',
            success: (res) => {
                this.setData({
                    longitude: res.longitude,
                    latitude: res.latitude,
                    isAtMyLocation: true,
                    isAtDestination: false
                });
            },
            fail: (err) => {
                console.error("定位失败：", err);
                wx.showToast({ title: "获取位置失败", icon: "none" });
            }
        });
    },

    // 点击按钮返回当前位置
    backToMyLocation() {
        const mapCtx = wx.createMapContext('myMap');
        mapCtx.moveToLocation();  // 调用地图API回到当前位置
        this.setData({
            isAtMyLocation: true,
            isAtDestination: false,
            scale: 16
          });
        wx.showToast({ title: "已回到当前位置", icon: "none" });
    },
    // 定位到目的地
    ToLocation() {
        
        this.setData({
            longitude: this.data.markers[0].longitude,
            latitude: this.data.markers[0].latitude,
            scale: 16,
            isAtDestination: false,
            isAtDestination: true
        });
        wx.showToast({ title: "已定位到目的地", icon: "none" });
    },
    
});