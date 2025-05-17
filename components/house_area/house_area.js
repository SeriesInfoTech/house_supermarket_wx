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
    isTag:false,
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
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        area: isSameButton ? '' : itemArea 
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})