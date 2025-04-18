// components/house_price/house_price.js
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
        title: '5000以下'
      },
      {
        id: 2,
        title: '5000-6000'
      },
      {
        id: 3,
        title: '6000-7000'
      },
      {
        id: 4,
        title: '7000-8000'
      },
      {
        id: 5,
        title: '8000及以上'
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