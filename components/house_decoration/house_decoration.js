// components/house_decoration/house_decoration.js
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
        decoration: '精装'
      },
      {
        id: 2,
        decoration: '简装'
      },
      {
        id: 3,
        decoration: '毛坯'
      },
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const itemDecoration = e.currentTarget.dataset.decoration
      // console.log(itemId);
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        decorationStandard: isSameButton ? '' : itemDecoration
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})