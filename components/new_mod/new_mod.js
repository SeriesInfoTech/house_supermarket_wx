// components/new_mod/new_mod.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    // 新闻列表数据
    newsList: {
      type: Array,
      value: []
    },
    // 是否正在加载
    loading: {
      type: Boolean,
      value: false
    },
    // 是否没有更多数据
    noMore: {
      type: Boolean,
      value: false
    },
    // 是否显示加载更多
    showLoadMore: {
      type: Boolean,
      value: false
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    searchKeyword: '', // 搜索关键词
    filteredNewsList: [], // 过滤后的新闻列表
    active: 0, // 当前激活的标签页索引
    typeList: [], // 类型列表
    currentTypeId: '' // 当前选中的类型ID
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      this.loadTypeList();
      this.updateFilteredList();
    }
  },

  /**
   * 监听属性变化
   */
  observers: {
    'newsList': function(newsList) {
      this.updateFilteredList();
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {
    /**
     * 搜索输入事件
     */
    onSearchInput(e) {
      this.setData({
        searchKeyword: e.detail.value
      });
      this.updateFilteredList();
    },

    /**
     * 搜索确认事件
     */
    onSearchConfirm() {
      this.updateFilteredList();
    },

    /**
     * 新闻项点击事件
     */
    onNewsItemTap(e) {
      const item = e.currentTarget.dataset.item;
      this.triggerEvent('newsItemTap', { item });
    },

    /**
     * 更新过滤后的新闻列表
     */
    updateFilteredList() {
      const { newsList, searchKeyword } = this.data;

      if (!searchKeyword.trim()) {
        // 没有搜索关键词，显示所有新闻
        this.setData({
          filteredNewsList: newsList
        });
      } else {
        // 根据标题过滤新闻
        const filtered = newsList.filter(item =>
          item.title && item.title.toLowerCase().includes(searchKeyword.toLowerCase())
        );
        this.setData({
          filteredNewsList: filtered
        });
      }
    },

    /**
     * 加载类型列表
     */
    async loadTypeList() {
      try {
        // 这里需要引入request方法，您可能需要根据实际项目结构调整路径
        const { request } = require('../../request/index.js');

        // 并行获取两套标签数据
        const [askTypesRes, landTypesRes] = await Promise.all([
          request({
            url: '/res/ask/type/page',
            method: 'GET'
          }),
          request({
            url: '/res/land/type/page',
            method: 'GET'
          })
        ]);

        let allTypeList = [{ id: '', typeName: '全部' }];

        // 处理楼市资讯类型
        if (askTypesRes.data.code === 0) {
          const askTypes = askTypesRes.data.data.list || [];
          allTypeList = allTypeList.concat(askTypes.map(item => ({
            ...item,
            category: 'ask' // 标记数据来源
          })));
        }

        // 处理土地相关类型
        if (landTypesRes.data.code === 0) {
          const landTypes = landTypesRes.data.data.list || [];
          allTypeList = allTypeList.concat(landTypes.map(item => ({
            ...item,
            category: 'land' // 标记数据来源
          })));
        }

        this.setData({
          typeList: allTypeList,
          currentTypeId: '' // 默认选择"全部"
        });
      } catch (error) {
        console.error('获取类型列表失败:', error);
      }
    },

    /**
     * 标签页切换事件
     */
    onTabChange(event) {
      const { index } = event.detail;
      const { typeList } = this.data;

      if (typeList[index]) {
        const selectedType = typeList[index];
        console.log('组件标签切换:', selectedType.typeName, 'id:', selectedType.id, 'category:', selectedType.category);

        this.setData({
          active: index,
          currentTypeId: selectedType.id
        });

        // 触发自定义事件，通知父组件标签页切换和类型ID变化
        this.triggerEvent('tabChange', {
          index,
          typeId: selectedType.id,
          typeName: selectedType.typeName,
          category: selectedType.category || 'ask', // 传递数据来源类别
          isAll: selectedType.id === '' // 标记是否为"全部"选项
        });
      }
    }
  }
})