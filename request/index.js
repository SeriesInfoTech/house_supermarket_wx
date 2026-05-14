let ajaxTimes = 0;
const baseUrl = "https://res.hnssyin.cn";
// const baseUrl = "http://10.104.0.106:18040";
// const baseUrl = "http://192.168.2.154:8080";
// const baseUrl = "http://10.102.33.194:8080";
// const baseUrl = "http://10.102.197.97:8080";

export const request = (params) => {
  let header = { ...params.header };
  if (params.url.includes("/auth/") || params.url.includes("/sys/favorite/") || params.url.includes("/sys/notice/")) {
    header["Authorization"] = wx.getStorageSync("token");
  }

  ajaxTimes++;

  wx.showLoading({
    title: "加载中",
    mask: true
  });

  // 温
  //   const baseUrl = "http://10.102.111.12:8000" 
  //   魏
  // const baseUrl = "http://10.102.95.145:8000" 
  // 毒枭
  // const baseUrl = "http://10.102.151.79:8080"
  return new Promise((resolve, reject) => {
    wx.request({
      ...params,
      header: header,
      url: baseUrl + params.url,
      success: (result) => {
        resolve(result);
      },
      fail: (err) => {
        reject(err);
      },
      complete: () => {
        ajaxTimes--;
        if (ajaxTimes === 0) {

          wx.hideLoading();
        }
      }
    });
  })
}
export {
  baseUrl
};

