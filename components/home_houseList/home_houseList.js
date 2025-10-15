import request from "../../utils/request";

const CATEGORY_ENDPOINT_MAP = {
  new: "/res/projectOnSale/page",
  second: "/res/houseshinfo/page",
  special: "/res/estateinfo/page?special=1",
  auction: "/res/houseahinfo/page?auction=1",
  rent: "/res/leaseinfo/page",
};

Component({
  properties: {
    category: { type: String, value: "new", observer: "loadData" },
  },
  data: {
    list: [],
    page: 1,
    pageSize: 5,
    loading: false,
  },
  methods: {
    async loadData() {
      const category = this.data.category;
      let list = [];
      if (category === "new") {
        list = [
          {
            id: 1,
            projectName: "威宁青运村",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "在售",
            price: "13760",
            address: "庆歌路10号（体育中心旁）",
            tags: ["品牌房企", "即买即办补贴", "好房子悦生活", "优质教育"],
          },
          {
            id: 2,
            projectName: "轨道壹号城（轨道御珑壹号城）",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "尾盘",
            price: "15125",
            address: "高坡岭路36号",
            tags: ["热门推荐", "近地铁", "团购楼盘", "改善置业"],
          },
          {
            id: 3,
            projectName: "威宁·首府",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "在售",
            price: "7507",
            address: "威宁市市区那洪大道41号",
            tags: ["品牌房企", "即买即办补贴", "好房子悦生活", "优质教育"],
          },
          {
            id: 4,
            projectName: "威宁青川里",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "在售",
            price: "",
            address: "南宁市青秀区陈西路5号",
            tags: ["品牌房企", "即买即办补贴", "好房子悦生活", "以旧换新"],
          },
          {
            id: 5,
            projectName: "轨道步云江畔",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "在售",
            price: "10966",
            address: "南宁市邕宁区步云路39号",
            tags: ["旅居南宁", "品牌房企", "即买即办补贴", "好房子悦生活"],
          },
          {
            id: 6,
            projectName: "轨道御澜上城",
            img: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            tag: "在售",
            price: "11559",
            address: "南宁市良庆区玉洞大道39号（第四小学和地铁口旁）",
            tags: ["旅居南宁", "即买即办补贴", "好房子悦生活", "优质教育"],
          },
        ];
      } else if (category === "second") {
        list = [
          {
            id: 1,
            coverImg: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            houseName: "南宁澳门门街",
            plot: "兴宁区",
            type: "1室1厅1卫",
            verificationCode: "2025071003644",
            totalPrice: "39",
            price: "9074",
            listTime: "90天前",
            status: "产证核验",
          },
          {
            id: 2,
            coverImg: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            houseName: "南宁万达茂",
            plot: "邕宁区",
            type: "4室2厅2卫",
            verificationCode: "2025071002609",
            totalPrice: "180",
            price: "15001",
            listTime: "90天前",
            status: "产证核验",
          },
          {
            id: 3,
            coverImg: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            houseName: "金碧花园",
            plot: "青秀区",
            type: "2室1厅1卫",
            verificationCode: "2025071003300",
            totalPrice: "95",
            price: "12443",
            listTime: "90天前",
            status: "产证核验",
          },
        ];
      } else if (category === "auction") {
        list = [
          {
            id: 1,
            coverImg: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            projectName:
              "南宁市青秀区凤凰岭路16号荣和大地·公园大道8号楼1单元二十层2001号",
            estateName: "荣和大地",
            area: "92.38",
            startPrice: "184.25",
            startTime: "2023-04-22 10:00",
            status: "一拍",
            auctionStatus: "正在拍卖",
            tags: ["可贷款"],
          },
          {
            id: 2,
            coverImg: "https://imgs.699pic.com/images/500/545/039.jpg!seo.v1",
            projectName: "南宁市西乡塘区鲁班路93号瀚林华府01栋B座1601号",
            estateName: "瀚林华府",
            area: "143.98",
            startPrice: "151.04",
            startTime: "2023-06-15 10:00",
            status: "一拍",
            auctionStatus: "正在拍卖",
            tags: ["9折起拍", "可贷款"],
          },
        ];
      }
      this.setData({ list });
    },
    onMore() {
      this.triggerEvent("more", { category: this.data.category });
    },
  },
  lifetimes: {
    attached() {
      this.loadData();
    },
  },
});
