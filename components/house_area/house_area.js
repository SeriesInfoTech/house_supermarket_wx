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
    activeId: 1,
    itemList: [
      {
        id: 1,
        title: '红旗区'
      },
      {
        id: 2,
        title: '牧野区'
      },
      {
        id: 3,
        title: '卫滨区'
      },
      {
        id: 4,
        title: '凤泉区'
      },
      {
        id: 5,
        title: '经开区'
      },
      {
        id: 6,
        title: '高新区'
      }
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemTitle = e.currentTarget.dataset.title
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId
      })
      this.triggerEvent('change',{
        id:itemId,
        title:itemTitle
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})