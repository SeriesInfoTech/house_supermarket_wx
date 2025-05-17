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
    isTag:false,
    itemList: [
      {
        id: 1,
        form: '住宅',
        value:'0'
      },
      {
        id: 2,
        form: '办公',
        value:'1'
      },
      {
        id: 3,
        form: '商业',
        value:'2'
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
      console.log(itemForm);
      // console.log(itemId);
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        buildingType: isSameButton ? '' : itemForm 
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})