// components/house_size/house_size.js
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
        title: '90㎡以下'
      },
      {
        id: 2,
        title: '90-120㎡'
      },
      {
        id: 3,
        title: '120-140㎡'
      },
      {
        id: 4,
        title: '140㎡以上'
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