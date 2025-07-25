// components/house_form/house_form.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    isHouseMarket: {
      type: Boolean,
      value: false
    },
    tabActive: {
      type: String,
      value: 'new'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    activeId: 0,
    isTag:false,
    tabActive: 'new',
    tabs: [
      { id:1,value: 'new', form: '配售房' },
      { id:2,value: 'commercial', form: '商品房' }
    ],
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
    },
    
    onTabTap(e) {
      const tabValue = e.currentTarget.dataset.value;
      // 如果点击的是当前已选中的tab，不做任何操作
      if (tabValue === this.data.tabActive) return;
      
      this.setData({
        tabActive: tabValue
      });
      
      // 触发事件通知父组件tab已切换
      this.triggerEvent('tabChange', {
        value: tabValue
      });
    }
  }
})