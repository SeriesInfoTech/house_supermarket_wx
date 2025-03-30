// components/market/market.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    itemList: [
      {
        id: 1,
        src: 'https://img.js.design/assets/img/67e3f500429d6bf4890a51ec.png#7d11fa19f8992dbba7cc185112be0296',
        title: '二手房参考价'
      },
      {
        id: 2,
        src: 'https://img.js.design/assets/img/67e40250cf31bff677b3423a.png#97b110be68e3da2ef03e3b6a642cb708',
        title: '一手房成交'
      },
      {
        id: 3,
        src: 'https://img.js.design/assets/img/67e402fa6cfd1689b99ae300.png#586bd4e9e37776a174a3c7154c0ee941',
        title: '二手房成交'
      },
      {
        id: 4,
        src: 'https://img.js.design/assets/img/67e4036ccf31bff677b37045.png#c3b579b8ce08e02b73ab42138792680a',
        title: '商品住房成交量'
      }
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onTtemTap(e){
      const itemId = e.currentTarget.dataset.id
      wx.navigateTo({
        url:''
      })
    }
  }
})