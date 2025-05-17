// components/house_price/house_price.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    select: {
      type:String,
      value:''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    activeId: 0,
    isTag:false,
    itemList:[
      {
        id: 1,
        price: '5000以下',
        minMoney:'null',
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
        maxMoney:'null',
      },
    ],
    itemList1: [
      {
        id: 1,
        price: '500以下',
        minMoney:'null',
        maxMoney:500,
      },
      {
        id: 2,
        price: '500-1000',
        minMoney:500,
        maxMoney:1000,
      },
      {
        id: 3,
        price: '1000-2000',
        minMoney:1000,
        maxMoney:2000,
      },
      {
        id: 4,
        price: '2000及以上',
        minMoney:2000,
        maxMoney:'null',
      },
      
    ],
    itemList2: [
      {
        id: 1,
        price: '50w以下',
        minMoney:'null',
        maxMoney:50,
      },
      {
        id: 2,
        price: '50w-100w',
        minMoney:50,
        maxMoney:100,
      },
      {
        id: 3,
        price: '100w-150w',
        minMoney:100,
        maxMoney:150,
      },
      {
        id: 4,
        price: '150w-200w',
        minMoney:150,
        maxMoney:200,
      },
      {
        id: 5,
        price: '200w以上',
        minMoney:200,
        maxMoney:'null',
      },
      
    ],
   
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
      const isSameButton = itemId === this.data.activeId;
      this.setData({
        isTag:!isSameButton,
        activeId: isSameButton ? null : itemId
      })
      this.triggerEvent('change', {
        id: itemId,
        minMoney: isSameButton ? '' : minMoney,
        maxMoney: isSameButton ? '' : maxMoney,
      });
      wx.navigateTo({
        url:''
      })
    }
  }
})