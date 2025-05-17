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
    activeId: 0,
    isTag:false,
    itemList: [
      {
        id: 1,
        type: '一居室',
        value:'1'
      },
      {
        id: 2,
        type: '二居室',
        value:'2'
      },
      {
        id: 3,
        type: '三居室',
        value:'3'
      },
      {
        id: 4,
        type: '四居室及以上',
        value:'4'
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
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        type: isSameButton ? '' : itemType 
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})