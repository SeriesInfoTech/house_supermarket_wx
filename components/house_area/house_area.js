// components/house_area/house_area.js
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
    activeId: 0,
    itemList: [
      {
        id: 1,
        area: '红旗区'
      },
      {
        id: 2,
        area: '牧野区'
      },
      {
        id: 3,
        area: '卫滨区'
      },
      {
        id: 4,
        area: '凤泉区'
      },
      {
        id: 5,
        area: '经开区'
      },
      {
        id: 6,
        area: '高新区'
      }
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemArea = e.currentTarget.dataset.area
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId
      })
      this.triggerEvent('change',{
        id:itemId,
        area:itemArea
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})