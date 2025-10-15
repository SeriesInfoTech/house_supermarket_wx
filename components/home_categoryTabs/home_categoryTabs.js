Component({
  properties: {
    activeKey: { type: String, value: "new" },
  },
  data: {
    topTabs: [
      { key: "new", title: "新房" },
      { key: "second", title: "二手房" },
    ],
    bottomTabs: [
      { key: "special", title: "特殊房源" },
      { key: "auction", title: "法拍房" },
      { key: "rent", title: "租赁" },
    ],
  },
  methods: {
    onTap(e) {
      const key = e.currentTarget.dataset.key;
      if (key === this.data.activeKey) return;
      this.setData({ activeKey: key });
      this.triggerEvent("change", { key });
    },
  },
});
