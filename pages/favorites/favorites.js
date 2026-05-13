import { request } from '../../request/index';

Page({
    data: {
        favoriteList: [],
        page: 1,
        limit: 10,
        total: 0,
        loading: false,
        loadingMore: false,
        hasMore: true,
        activeTab: 0,
        tabs: [
            { name: '全部', projectType: '' },
            { name: '在售', projectType: '1' },
            { name: '商品房', projectType: '2' },
            { name: '二手房', projectType: '3' }
        ],
        currentProjectType: ''
    },

    onLoad() {
        this.loadFavorites();
    },

    onPullDownRefresh() {
        this.setData({
            page: 1,
            hasMore: true,
            favoriteList: []
        });
        this.loadFavorites().then(() => {
            wx.stopPullDownRefresh();
        });
    },

    onReachBottom() {
        if (this.data.hasMore && !this.data.loadingMore) {
            this.loadMore();
        }
    },

    switchTab(e) {
        const index = e.currentTarget.dataset.index;
        const projectType = this.data.tabs[index].projectType;
        this.setData({
            activeTab: index,
            currentProjectType: projectType,
            page: 1,
            hasMore: true,
            favoriteList: []
        });
        this.loadFavorites();
    },

    async loadFavorites() {
        this.setData({ loading: true });
        try {
            const params = {
                page: this.data.page,
                limit: this.data.limit
            };
            if (this.data.currentProjectType) {
                params.projectType = this.data.currentProjectType;
            }

            const res = await request({
                url: '/sys/favorite/page',
                method: 'GET',
                data: params
            });

            if (res.data.code === 0 && res.data.data) {
                const list = res.data.data.list || [];
                const total = res.data.data.total || 0;
                this.setData({
                    favoriteList: list,
                    total: total,
                    hasMore: list.length < total
                });
            } else {
                this.setData({
                    favoriteList: [],
                    total: 0,
                    hasMore: false
                });
            }
        } catch (error) {
            console.error('获取收藏列表失败:', error);
            wx.showToast({ title: '获取收藏列表失败', icon: 'none' });
        } finally {
            this.setData({ loading: false });
        }
    },

    async loadMore() {
        if (!this.data.hasMore || this.data.loadingMore) return;

        this.setData({
            page: this.data.page + 1,
            loadingMore: true
        });

        try {
            const params = {
                page: this.data.page,
                limit: this.data.limit
            };
            if (this.data.currentProjectType) {
                params.projectType = this.data.currentProjectType;
            }

            const res = await request({
                url: '/sys/favorite/page',
                method: 'GET',
                data: params
            });

            if (res.data.code === 0 && res.data.data) {
                const newList = res.data.data.list || [];
                this.setData({
                    favoriteList: [...this.data.favoriteList, ...newList],
                    hasMore: this.data.favoriteList.length + newList.length < this.data.total
                });
            }
        } catch (error) {
            console.error('加载更多失败:', error);
            this.setData({ page: this.data.page - 1 });
        } finally {
            this.setData({ loadingMore: false });
        }
    },

    navigateToDetail(e) {
        const item = e.currentTarget.dataset.item;
        const id = item.projectId || item.id;
        const projectType = String(item.projectType);
        if (projectType === '1') {
            wx.navigateTo({ url: `/pages/house/house?house_id=${id}` });
        } else if (projectType === '2') {
            wx.navigateTo({ url: `/pages/forsaleHouse/forsaleHouse?house_id=${id}` });
        } else if (projectType === '3') {
            wx.navigateTo({ url: `/pages/twohand/twohand?house_id=${id}` });
        }
    },

    removeFavorite(e) {
        const item = e.currentTarget.dataset.item;
        const projectId = item.projectId || item.id;
        const projectType = Number(item.projectType);
        wx.showModal({
            title: '提示',
            content: '确定要取消收藏该项目吗？',
            success: (res) => {
                if (res.confirm) {
                    request({
                        url: '/sys/favorite/delete',
                        method: 'PUT',
                        data: {
                            projectIds: [projectId],
                            projectType: projectType
                        }
                    }).then(res => {
                        if (res.data.code === 0) {
                            wx.showToast({ title: '取消收藏成功', icon: 'success' });
                            this.loadFavorites();
                        } else {
                            wx.showToast({ title: res.data.msg || '取消收藏失败', icon: 'none' });
                        }
                    }).catch(() => {
                        wx.showToast({ title: '取消收藏失败', icon: 'none' });
                    });
                }
            }
        });
    }
});
