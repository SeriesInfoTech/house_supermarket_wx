// components/house_price/house_price.js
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
        price: '5000以下',
        minMoney:null,
        maxMoney:5000,
      },
      {
        id: 2,
        price: '5000-6000',
        minMoney:5000,
        maxMoney:6000,
      },
      {
        id: 3,
        price: '6000-7000',
        minMoney:6000,
        maxMoney:7000,
      },
      {
        id: 4,
        price: '7000-8000',
        minMoney:7000,
        maxMoney:8000,
      },
      {
        id: 5,
        price: '8000及以上',
        minMoney:8000,
        maxMoney:null,
      },
      
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    onItemTap(e){
      const itemId = e.currentTarget.dataset.id
      const minMoney = e.currentTarget.dataset.minmoney
      const maxMoney = e.currentTarget.dataset.maxmoney
      // console.log(itemId);
      this.setData({
        activeId: itemId === this.data.activeId ? null : itemId
      })
      this.triggerEvent('change',{
        id:itemId,
        minMoney:minMoney,
        maxMoney:maxMoney
      })
      wx.navigateTo({
        url:''
      })
    }
  }
})