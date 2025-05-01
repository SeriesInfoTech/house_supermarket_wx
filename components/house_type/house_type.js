// components/house_type/house_type.js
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
        type: '一居室'
      },
      {
        id: 2,
        type: '二居室'
      },
      {
        id: 3,
        type: '三居室'
      },
      {
        id: 4,
        type: '四居室'
      },
      {
        id: 5,
        title: '五居室及以上'
      },
      
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemType = e.currentTarget.dataset.type
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId // 实现点击切换
      })
      this.triggerEvent('change',{
        id:itemId,
        type:itemType
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})