// components/rent_way/rent_way.js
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
        title: '整租',
        value:'0'
      },
      {
        id: 2,
        title: '合租',
        value:'1'
      },
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemWay = e.currentTarget.dataset.way
      // console.log(itemId);
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        way: isSameButton ? '' : itemWay 
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})