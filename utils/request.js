// request.js
function request(url, data = {}, method = 'GET') {
  let header = {'Content-Type': 'application/json; charset=utf-8'}; 
  if (url.includes("/auth/") || url.includes("/sys/favorite/")) {
    try {
      const token = wx.getStorageSync("token");
      if (token) {
        header["Authorization"] = `Bearer ${token}`; 
      } else {
        console.warn("未找到token，请先登录");
      }
    } catch (e) {
      console.error("获取token失败:", e);
    }
  }
  return new Promise((resolve, reject) => {
    wx.showLoading({
      title: '加载中...'
    });
    wx.request({
      url: 'https://res.hnssyin.cn' + url, 
      // url: 'http://10.104.0.106:18040' + url, 
      // url: 'http://192.168.2.154:8080' + url, 
      // url: 'http://10.102.33.194:8080' + url, 

      // url: 'http://10.102.197.97:8080' + url, 
      data: data,
      method: method,
      header: header,
      success: (res) => {
        wx.hideLoading();
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(new Error('请求失败，状态码：' + res.statusCode));
        }
      },
      fail: (err) => {
        wx.hideLoading();
        reject(new Error('网络请求失败：' + err.errMsg));
      }
    });
  });
}

export default request;
