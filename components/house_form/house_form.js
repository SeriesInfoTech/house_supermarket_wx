// components/house_form/house_form.js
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
        title: '住宅'
      },
      {
        id: 2,
        title: '办公'
      },
      {
        id: 3,
        title: '商业'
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