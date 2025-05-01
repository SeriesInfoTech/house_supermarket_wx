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
    activeId: 0,
    itemList: [
      {
        id: 1,
        form: '住宅'
      },
      {
        id: 2,
        form: '办公'
      },
      {
        id: 3,
        form: '商业'
      },
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemForm = e.currentTarget.dataset.form
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId
      })
      this.triggerEvent('change',{
        id:itemId,
        buildingType:itemForm
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})