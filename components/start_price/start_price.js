// components/start_price/start_price.js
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
    activeId: 1,
    itemList: [
      {
        id: 1,
        title: '50万以下'
      },
      {
        id: 2,
        title: '50-100万'
      },
      {
        id: 3,
        title: '100-200万'
      },
      {
        id: 4,
        title: '200万以上'
      },
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})