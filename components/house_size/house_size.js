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
    activeId: 0,
    isTag:false,
    itemList: [
      {
        id: 1,
        size: '90㎡以下',
        minSpace:'null',
        maxSpace:90
      },
      {
        id: 2,
        size: '90-120㎡',
        minSpace:90,
        maxSpace:120
      },
      {
        id: 3,
        size: '120-140㎡',
        minSpace:120,
        maxSpace:140
      },
      {
        id: 4,
        size: '140㎡以上',
        minSpace:140,
        maxSpace:'null'
      },
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const minSpace = e.currentTarget.dataset.minspace
      const maxSpace = e.currentTarget.dataset.maxspace
      
      // console.log(itemId);
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        minSpace: isSameButton ? '' : minSpace,
        maxSpace: isSameButton ? '' : maxSpace,
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})