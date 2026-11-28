// 步行時間以中原大學懷恩樓為起點；價格與評論為使用者蒐集，尚未獨立查證。
const restaurantData = {
  "牛肉麵": [
    {
      "name": "集英會牛肉麵館 中原店",
      "walkMinutes": 8,
      "review": "",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%9B%86%E8%8B%B1%E6%9C%83%E7%89%9B%E8%82%89%E9%BA%B5%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "老師傅牛肉麵",
      "walkMinutes": 8,
      "review": "",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%80%81%E5%B8%AB%E5%82%85%E7%89%9B%E8%82%89%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "炒飯": [
    {
      "name": "186熱炒",
      "walkMinutes": null,
      "review": "炒飯味道很香，而且冬瓜茶無限暢飲，每個禮拜都會吃一次",
      "dish": "肉絲炒飯",
      "price": "",
      "address": "中原大學學生餐廳",
      "map": "https://www.google.com/maps/search/?api=1&query=186%E7%86%B1%E7%82%92%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3"
    }
  ],
  "水餃": [
    {
      "name": "286信實水餃",
      "walkMinutes": 6,
      "review": "價格算便宜吃過幾次，還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=286%E4%BF%A1%E5%AF%A6%E6%B0%B4%E9%A4%83%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "三明治": [
    {
      "name": "晨食司控",
      "walkMinutes": 4,
      "review": "老師之前推薦過，不過我還沒吃過。",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%99%A8%E9%A3%9F%E5%8F%B8%E6%8E%A7%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "咖哩飯": [
    {
      "name": "隹又隹咖哩·玩具·古物",
      "walkMinutes": 7,
      "review": "吃過一次味道還可以，咖哩偏稀",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%9A%B9%E5%8F%88%E9%9A%B9%E5%92%96%E5%93%A9%C2%B7%E7%8E%A9%E5%85%B7%C2%B7%E5%8F%A4%E7%89%A9%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "好食屋 中壢中原店",
      "walkMinutes": 4,
      "review": "評價看起來還不錯，學生免費加乳酪絲（待確認），看起來大家最推薦咖哩豬排的麵或飯",
      "dish": "咖哩豬排麵或飯",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%A5%BD%E9%A3%9F%E5%B1%8B%20%E4%B8%AD%E5%A3%A2%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "出神燒肉咖哩 TRANCE",
      "walkMinutes": 4,
      "review": "老師分享，看了下菜單，偏貴，飯、醬、湯可以免費續一次（待確認）",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%87%BA%E7%A5%9E%E7%87%92%E8%82%89%E5%92%96%E5%93%A9%20TRANCE%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "天地咖哩Daddy's Curry(中原店)",
      "walkMinutes": 2,
      "review": "老師分享，在實踐路上",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%A4%A9%E5%9C%B0%E5%92%96%E5%93%A9Daddy%27s%20Curry%28%E4%B8%AD%E5%8E%9F%E5%BA%97%29%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "地瓜球": [
    {
      "name": "開運屋地瓜球QQ蛋",
      "walkMinutes": 7,
      "review": "吃過好幾次，好吃，缺點就是很多人",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%96%8B%E9%81%8B%E5%B1%8B%E5%9C%B0%E7%93%9C%E7%90%83QQ%E8%9B%8B%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "義大利麵": [
    {
      "name": "PAPAFUN趴趴樂パパ楽",
      "walkMinutes": 4,
      "review": "看了一下評價高，但價格偏貴要200多",
      "dish": "",
      "price": "200多元（待確認）",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=PAPAFUN%E8%B6%B4%E8%B6%B4%E6%A8%82%E3%83%91%E3%83%91%E6%A5%BD%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "亞米秀義式坊 原街坊117",
      "walkMinutes": 5,
      "review": "沒吃過，找了滿久的，這間算評價不錯又不會太遠，而且看評論算平價、CP值高，衛生看起來也還行",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%BA%9E%E7%B1%B3%E7%A7%80%E7%BE%A9%E5%BC%8F%E5%9D%8A%20%E5%8E%9F%E8%A1%97%E5%9D%8A117%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "Verona 義式餐廳",
      "walkMinutes": 7,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=Verona%20%E7%BE%A9%E5%BC%8F%E9%A4%90%E5%BB%B3%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "拉麵": [
    {
      "name": "黑宅拉麵",
      "walkMinutes": 4,
      "review": "滿平價的偶爾會去吃，味道也不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%BB%91%E5%AE%85%E6%8B%89%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "京の椿日式拉麵",
      "walkMinutes": 3,
      "review": "湯頭比黑宅濃一些，可以暢飲，沒記錯是茶類的，但貴一點",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E3%81%AE%E6%A4%BF%E6%97%A5%E5%BC%8F%E6%8B%89%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "小松拉麵 中原夜市店",
      "walkMinutes": 6,
      "review": "經常看到一堆人排隊，所以一直沒有找機會吃",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%9D%BE%E6%8B%89%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%9C%E5%B8%82%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "滷肉飯": [
    {
      "name": "中原麵疙瘩",
      "walkMinutes": 8,
      "review": "味道不油不膩，很推薦配炒青菜一起吃",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%8E%9F%E9%BA%B5%E7%96%99%E7%98%A9%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "麵疙瘩": [
    {
      "name": "中原麵疙瘩",
      "walkMinutes": 8,
      "review": "味道很好，不知道吃什麼的時候，我都吃這個",
      "dish": "榨菜麵疙瘩",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%8E%9F%E9%BA%B5%E7%96%99%E7%98%A9%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "鍋貼": [
    {
      "name": "六品閣 麵食館",
      "walkMinutes": 9,
      "review": "沒辦法，要吃就只剩這一家了",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E5%93%81%E9%96%A3%20%E9%BA%B5%E9%A3%9F%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "烏龍麵": [
    {
      "name": "好食屋 中壢中原店",
      "walkMinutes": 4,
      "review": "評價看起來還不錯，學生免費加乳酪絲（待確認），看起來大家最推薦咖哩豬排的麵或飯",
      "dish": "咖哩豬排麵或飯",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%A5%BD%E9%A3%9F%E5%B1%8B%20%E4%B8%AD%E5%A3%A2%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "森沐日式食堂",
      "walkMinutes": 8,
      "review": "評價不錯，屬於平價類型的餐廳",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%A3%AE%E6%B2%90%E6%97%A5%E5%BC%8F%E9%A3%9F%E5%A0%82%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "丼飯": [
    {
      "name": "丼心丼中原総店",
      "walkMinutes": 7,
      "review": "老師之前分享的，飯好吃有點少，可續飯或醬，CP值高，但也有同學覺得小貴",
      "dish": "牛肉丼飯",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%BC%E5%BF%83%E4%B8%BC%E4%B8%AD%E5%8E%9F%E7%B7%8F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "一起開丼",
      "walkMinutes": 5,
      "review": "也是老師分享的，在女宿旁邊",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%80%E8%B5%B7%E9%96%8B%E4%B8%BC%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "蛋包飯": [
    {
      "name": "軟蛋醬 蛋包飯專門製作所 桃園中原店",
      "walkMinutes": 5,
      "review": "評價滿好的一家店",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%BB%9F%E8%9B%8B%E9%86%AC%20%E8%9B%8B%E5%8C%85%E9%A3%AF%E5%B0%88%E9%96%80%E8%A3%BD%E4%BD%9C%E6%89%80%20%E6%A1%83%E5%9C%92%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "雞腿飯": [
    {
      "name": "秋吉便當",
      "walkMinutes": 4,
      "review": "評價不錯，CP值高",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%A7%8B%E5%90%89%E4%BE%BF%E7%95%B6%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "宜珍快餐",
      "walkMinutes": 6,
      "review": "評價不差，CP值也很高",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%AE%9C%E7%8F%8D%E5%BF%AB%E9%A4%90%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "乾麵": [
    {
      "name": "小而大餃子館",
      "walkMinutes": 3,
      "review": "味道不錯，便宜實惠",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E8%80%8C%E5%A4%A7%E9%A4%83%E5%AD%90%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "福州乾拌麵",
      "walkMinutes": 3,
      "review": "唯一真神太便宜了",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E5%B7%9E%E4%B9%BE%E6%8B%8C%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "炒麵": [
    {
      "name": "186熱炒",
      "walkMinutes": null,
      "review": "便宜好吃",
      "dish": "",
      "price": "",
      "address": "中原大學學生餐廳",
      "map": "https://www.google.com/maps/search/?api=1&query=186%E7%86%B1%E7%82%92%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3"
    },
    {
      "name": "楚記福建炒麵-中原總店",
      "walkMinutes": 6,
      "review": "其他家太遠了，看了一下評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%A5%9A%E8%A8%98%E7%A6%8F%E5%BB%BA%E7%82%92%E9%BA%B5-%E4%B8%AD%E5%8E%9F%E7%B8%BD%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "河粉": [
    {
      "name": "饗越食堂",
      "walkMinutes": 8,
      "review": "老師分享過的，評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%A5%97%E8%B6%8A%E9%A3%9F%E5%A0%82%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "Phở Wild 越式生牛肉河粉(中原店)",
      "walkMinutes": 9,
      "review": "餐點比饗越食堂貴",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Wild%20%E8%B6%8A%E5%BC%8F%E7%94%9F%E7%89%9B%E8%82%89%E6%B2%B3%E7%B2%89%28%E4%B8%AD%E5%8E%9F%E5%BA%97%29%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "米粉": [
    {
      "name": "學生餐廳E攤",
      "walkMinutes": null,
      "review": "在186熱炒旁邊，肉骨茶米粉好吃",
      "dish": "肉骨茶米粉",
      "price": "",
      "address": "中原大學學生餐廳",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3E%E6%94%A4%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3"
    },
    {
      "name": "中原麵疙瘩",
      "walkMinutes": 8,
      "review": "目前只有找到這一家有乾米粉，試吃心得待補充",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%8E%9F%E9%BA%B5%E7%96%99%E7%98%A9%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "粄條": [
    {
      "name": "蕭大立米糕 排骨酥麵",
      "walkMinutes": 9,
      "review": "整體評價都相當正面",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%95%AD%E5%A4%A7%E7%AB%8B%E7%B1%B3%E7%B3%95%20%E6%8E%92%E9%AA%A8%E9%85%A5%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "螺螄粉": [
    {
      "name": "小螺莉螺螄粉",
      "walkMinutes": 6,
      "review": "吃過一次，真的滿好吃的，想找機會再去吃",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E8%9E%BA%E8%8E%89%E8%9E%BA%E8%9E%84%E7%B2%89%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "鐵三中螺螄粉 中原店",
      "walkMinutes": 6,
      "review": "看了一下評價特好",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%90%B5%E4%B8%89%E4%B8%AD%E8%9E%BA%E8%9E%84%E7%B2%89%20%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "炒泡麵": [
    {
      "name": "倆仁Two Bros 炒泡麵",
      "walkMinutes": 6,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%80%86%E4%BB%81Two%20Bros%20%E7%82%92%E6%B3%A1%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "食麪 炒泡麵 炒麵",
      "walkMinutes": 6,
      "review": "也是評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%A3%9F%E9%BA%AA%20%E7%82%92%E6%B3%A1%E9%BA%B5%20%E7%82%92%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "鍋燒意麵": [
    {
      "name": "貝蛤蝦-鍋燒意麵",
      "walkMinutes": 6,
      "review": "評價不錯，價格130起跳",
      "dish": "",
      "price": "130元起",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%B2%9D%E8%9B%A4%E8%9D%A6-%E9%8D%8B%E7%87%92%E6%84%8F%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "中福鍋燒麵",
      "walkMinutes": 5,
      "review": "吃過一次，味道還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E7%A6%8F%E9%8D%8B%E7%87%92%E9%BA%B5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "燉飯": [
    {
      "name": "Verona 義式餐廳",
      "walkMinutes": 7,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=Verona%20%E7%BE%A9%E5%BC%8F%E9%A4%90%E5%BB%B3%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "烤肉飯": [
    {
      "name": "松川烤肉飯",
      "walkMinutes": 3,
      "review": "老師分享過，便當店，份量大",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%9D%BE%E5%B7%9D%E7%83%A4%E8%82%89%E9%A3%AF%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "燴飯": [
    {
      "name": "董記小館",
      "walkMinutes": 3,
      "review": "評價不差",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%91%A3%E8%A8%98%E5%B0%8F%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "壽司": [
    {
      "name": "朝酒晚舞居酒屋",
      "walkMinutes": 2,
      "review": "評價不錯但壽司品類偏少",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%9C%9D%E9%85%92%E6%99%9A%E8%88%9E%E5%B1%85%E9%85%92%E5%B1%8B%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "MAGiC TOUCH点爭鮮-中壢大全聯店",
      "walkMinutes": 15,
      "review": "偏遠，在大全聯那裡，評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=MAGiC%20TOUCH%E7%82%B9%E7%88%AD%E9%AE%AE-%E4%B8%AD%E5%A3%A2%E5%A4%A7%E5%85%A8%E8%81%AF%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "粥": [
    {
      "name": "粥大福-中壢中山店",
      "walkMinutes": 11,
      "review": "之前拔完牙齒，都喝這家的雞湯白粥，好喝",
      "dish": "雞湯白粥",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%B2%A5%E5%A4%A7%E7%A6%8F-%E4%B8%AD%E5%A3%A2%E4%B8%AD%E5%B1%B1%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "康櫻廣東粥",
      "walkMinutes": 6,
      "review": "吃過好幾次，味道不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%BA%B7%E6%AB%BB%E5%BB%A3%E6%9D%B1%E7%B2%A5%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "飯糰": [
    {
      "name": "米可立飯糰",
      "walkMinutes": 3,
      "review": "老師分享，評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%B1%B3%E5%8F%AF%E7%AB%8B%E9%A3%AF%E7%B3%B0%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "金金魚 - 自家製飯糰專賣",
      "walkMinutes": 7,
      "review": "評價滿好的",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%87%91%E9%87%91%E9%AD%9A%20-%20%E8%87%AA%E5%AE%B6%E8%A3%BD%E9%A3%AF%E7%B3%B0%E5%B0%88%E8%B3%A3%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "Pizza": [
    {
      "name": "德式披薩",
      "walkMinutes": 5,
      "review": "建議多點人去一起吃，可以吃比較多種",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%BE%B7%E5%BC%8F%E6%8A%AB%E8%96%A9%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "漢堡": [
    {
      "name": "國王漢堡",
      "walkMinutes": 8,
      "review": "評價還滿好的",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%9C%8B%E7%8E%8B%E6%BC%A2%E5%A0%A1%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "Aniki Burger（阿尼基美式餐廳）",
      "walkMinutes": 8,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=Aniki%20Burger%EF%BC%88%E9%98%BF%E5%B0%BC%E5%9F%BA%E7%BE%8E%E5%BC%8F%E9%A4%90%E5%BB%B3%EF%BC%89%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "吐司": [
    {
      "name": "晨食司控",
      "walkMinutes": 4,
      "review": "老師推薦過",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%99%A8%E9%A3%9F%E5%8F%B8%E6%8E%A7%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "7-ELEVEN 柏德門市",
      "walkMinutes": 3,
      "review": "味道滿不錯的",
      "dish": "晨光吐司",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=7-ELEVEN%20%E6%9F%8F%E5%BE%B7%E9%96%80%E5%B8%82%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "可頌": [
    {
      "name": "Baker Street 貝克街早午餐",
      "walkMinutes": 2,
      "review": "評價不錯，偏貴價格200起跳",
      "dish": "",
      "price": "200元起",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=Baker%20Street%20%E8%B2%9D%E5%85%8B%E8%A1%97%E6%97%A9%E5%8D%88%E9%A4%90%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "慕森早午餐Musen",
      "walkMinutes": 4,
      "review": "可頌價格160起跳",
      "dish": "",
      "price": "160元起",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%85%95%E6%A3%AE%E6%97%A9%E5%8D%88%E9%A4%90Musen%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "蛋餅": [
    {
      "name": "永和豆漿",
      "walkMinutes": 9,
      "review": "平時喜歡吃這家的起司蛋餅加豆漿",
      "dish": "起司蛋餅加豆漿",
      "price": "",
      "address": "桃園市中壢區普忠里實踐路42號",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%B0%B8%E5%92%8C%E8%B1%86%E6%BC%BF%20%E6%A1%83%E5%9C%92%E5%B8%82%E4%B8%AD%E5%A3%A2%E5%8D%80%E6%99%AE%E5%BF%A0%E9%87%8C%E5%AF%A6%E8%B8%90%E8%B7%AF42%E8%99%9F"
    }
  ],
  "蘿蔔糕": [
    {
      "name": "雪糕早午餐",
      "walkMinutes": 3,
      "review": "評價還不錯，蘿蔔糕在點心小品類",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%9B%AA%E7%B3%95%E6%97%A9%E5%8D%88%E9%A4%90%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "蔥油餅": [
    {
      "name": "紅色炸蛋蔥油餅",
      "walkMinutes": 7,
      "review": "評價不錯，是平價街頭小吃",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%B4%85%E8%89%B2%E7%82%B8%E8%9B%8B%E8%94%A5%E6%B2%B9%E9%A4%85%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "286水餃中原店",
      "walkMinutes": 4,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=286%E6%B0%B4%E9%A4%83%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "饅頭": [
    {
      "name": "永和豆漿",
      "walkMinutes": 9,
      "review": "",
      "dish": "",
      "price": "",
      "address": "桃園市中壢區普忠里實踐路42號",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%B0%B8%E5%92%8C%E8%B1%86%E6%BC%BF%20%E6%A1%83%E5%9C%92%E5%B8%82%E4%B8%AD%E5%A3%A2%E5%8D%80%E6%99%AE%E5%BF%A0%E9%87%8C%E5%AF%A6%E8%B8%90%E8%B7%AF42%E8%99%9F"
    }
  ],
  "燒餅": [
    {
      "name": "永和豆漿",
      "walkMinutes": 9,
      "review": "",
      "dish": "",
      "price": "",
      "address": "桃園市中壢區普忠里實踐路42號",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%B0%B8%E5%92%8C%E8%B1%86%E6%BC%BF%20%E6%A1%83%E5%9C%92%E5%B8%82%E4%B8%AD%E5%A3%A2%E5%8D%80%E6%99%AE%E5%BF%A0%E9%87%8C%E5%AF%A6%E8%B8%90%E8%B7%AF42%E8%99%9F"
    }
  ],
  "煎餃": [
    {
      "name": "286水餃中原店",
      "walkMinutes": 4,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=286%E6%B0%B4%E9%A4%83%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "蒸餃": [
    {
      "name": "六品閣 麵食館",
      "walkMinutes": 9,
      "review": "評價還行，目前只確認這家有蒸餃",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E5%93%81%E9%96%A3%20%E9%BA%B5%E9%A3%9F%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "小籠包": [
    {
      "name": "御冠園鮮肉湯包專賣店",
      "walkMinutes": 6,
      "review": "吃過好幾次，滿好吃的，人有點多建議早點去",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%BE%A1%E5%86%A0%E5%9C%92%E9%AE%AE%E8%82%89%E6%B9%AF%E5%8C%85%E5%B0%88%E8%B3%A3%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "學生餐廳A攤",
      "walkMinutes": null,
      "review": "吃過好幾次，味道不錯",
      "dish": "",
      "price": "",
      "address": "中原大學學生餐廳",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3A%E6%94%A4%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%E5%AD%B8%E7%94%9F%E9%A4%90%E5%BB%B3"
    }
  ],
  "刈包": [
    {
      "name": "中原旺福刈包",
      "walkMinutes": 5,
      "review": "評價比較少，但都算正面的",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E5%8E%9F%E6%97%BA%E7%A6%8F%E5%88%88%E5%8C%85%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "阿榮四神湯刈包",
      "walkMinutes": 9,
      "review": "過往食記是較推薦半肥半瘦",
      "dish": "半肥半瘦",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%98%BF%E6%A6%AE%E5%9B%9B%E7%A5%9E%E6%B9%AF%E5%88%88%E5%8C%85%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "蔥肉包": [
    {
      "name": "包好甲蔥燒包",
      "walkMinutes": 7,
      "review": "我平時懶得找東西吃，都吃這家的甲蔥燒",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%8C%85%E5%A5%BD%E7%94%B2%E8%94%A5%E7%87%92%E5%8C%85%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "火鍋": [
    {
      "name": "京宴鍋物/石頭鍋",
      "walkMinutes": 8,
      "review": "看了一下評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%BA%AC%E5%AE%B4%E9%8D%8B%E7%89%A9/%E7%9F%B3%E9%A0%AD%E9%8D%8B%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "羽之鍋-中壢",
      "walkMinutes": 3,
      "review": "味道還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%BE%BD%E4%B9%8B%E9%8D%8B-%E4%B8%AD%E5%A3%A2%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "攪攪風味小火鍋—中壢中原店",
      "walkMinutes": 10,
      "review": "味道還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%94%AA%E6%94%AA%E9%A2%A8%E5%91%B3%E5%B0%8F%E7%81%AB%E9%8D%8B%E2%80%94%E4%B8%AD%E5%A3%A2%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "牛排": [
    {
      "name": "超牛牛排-中壢本店",
      "walkMinutes": 3,
      "review": "老師分享200元吃到爽",
      "dish": "",
      "price": "200元（待確認）",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%B6%85%E7%89%9B%E7%89%9B%E6%8E%92-%E4%B8%AD%E5%A3%A2%E6%9C%AC%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "好饗牛牛排館",
      "walkMinutes": 24,
      "review": "滿遠的建議騎車去，也是老師分享",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%A5%BD%E9%A5%97%E7%89%9B%E7%89%9B%E6%8E%92%E9%A4%A8%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "唐老鴨牛排館總店",
      "walkMinutes": 3,
      "review": "老師分享，食物份量大",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%94%90%E8%80%81%E9%B4%A8%E7%89%9B%E6%8E%92%E9%A4%A8%E7%B8%BD%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "麻辣燙": [
    {
      "name": "木子白麻辣燙-中壢中原店",
      "walkMinutes": 3,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%9C%A8%E5%AD%90%E7%99%BD%E9%BA%BB%E8%BE%A3%E7%87%99-%E4%B8%AD%E5%A3%A2%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "一飛沖天麻辣燙關東煮-中原店",
      "walkMinutes": 9,
      "review": "評價也滿好的",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E4%B8%80%E9%A3%9B%E6%B2%96%E5%A4%A9%E9%BA%BB%E8%BE%A3%E7%87%99%E9%97%9C%E6%9D%B1%E7%85%AE-%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "生魚片": [
    {
      "name": "紳爺食堂",
      "walkMinutes": 7,
      "review": "評價滿好的，評論說不好找，在市場小巷子裡（市場名稱待確認）",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%B4%B3%E7%88%BA%E9%A3%9F%E5%A0%82%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "滝神 平價生魚片丼飯",
      "walkMinutes": 7,
      "review": "CP值取向明顯，評分也不差",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%BB%9D%E7%A5%9E%20%E5%B9%B3%E5%83%B9%E7%94%9F%E9%AD%9A%E7%89%87%E4%B8%BC%E9%A3%AF%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "湯泡飯": [
    {
      "name": "餵 湯泡飯（中原店）",
      "walkMinutes": 6,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%A4%B5%20%E6%B9%AF%E6%B3%A1%E9%A3%AF%EF%BC%88%E4%B8%AD%E5%8E%9F%E5%BA%97%EF%BC%89%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "燒烤": [
    {
      "name": "路邊烤肉WildBBQ 桃園中原店",
      "walkMinutes": 3,
      "review": "評價顯示味道很不錯，平均消費200-400元",
      "dish": "",
      "price": "200–400元",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E8%B7%AF%E9%82%8A%E7%83%A4%E8%82%89WildBBQ%20%E6%A1%83%E5%9C%92%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "純i串燒販賣所-中原店",
      "walkMinutes": 5,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%B4%94i%E4%B8%B2%E7%87%92%E8%B2%A9%E8%B3%A3%E6%89%80-%E4%B8%AD%E5%8E%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "焦糖楓串燒 中原直營店",
      "walkMinutes": 5,
      "review": "評價不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%84%A6%E7%B3%96%E6%A5%93%E4%B8%B2%E7%87%92%20%E4%B8%AD%E5%8E%9F%E7%9B%B4%E7%87%9F%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "鹽酥雞": [
    {
      "name": "台灣第一家鹽酥雞-中原",
      "walkMinutes": 3,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E7%81%A3%E7%AC%AC%E4%B8%80%E5%AE%B6%E9%B9%BD%E9%85%A5%E9%9B%9E-%E4%B8%AD%E5%8E%9F%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "柴柴鹹酥雞(炸物)",
      "walkMinutes": 2,
      "review": "評論對鹽酥雞的評價滿好的",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%9F%B4%E6%9F%B4%E9%B9%B9%E9%85%A5%E9%9B%9E%28%E7%82%B8%E7%89%A9%29%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "鐵板燒": [
    {
      "name": "焱 鐵板燒",
      "walkMinutes": 3,
      "review": "評論還滿正面的，平均消費在200-400元",
      "dish": "",
      "price": "200–400元",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E7%84%B1%20%E9%90%B5%E6%9D%BF%E7%87%92%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "大和鐵板炒",
      "walkMinutes": 3,
      "review": "評價還不錯，滿多評價都推薦雞排",
      "dish": "雞排",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E5%92%8C%E9%90%B5%E6%9D%BF%E7%82%92%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ],
  "炸雞": [
    {
      "name": "麥食堂 韓式炸雞、豆腐煲專賣店",
      "walkMinutes": 3,
      "review": "好評如潮",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E9%BA%A5%E9%A3%9F%E5%A0%82%20%E9%9F%93%E5%BC%8F%E7%82%B8%E9%9B%9E%E3%80%81%E8%B1%86%E8%85%90%E7%85%B2%E5%B0%88%E8%B3%A3%E5%BA%97%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    },
    {
      "name": "沙郎嘿韓式餐廳",
      "walkMinutes": 5,
      "review": "評價還不錯",
      "dish": "",
      "price": "",
      "address": "",
      "map": "https://www.google.com/maps/search/?api=1&query=%E6%B2%99%E9%83%8E%E5%98%BF%E9%9F%93%E5%BC%8F%E9%A4%90%E5%BB%B3%20%E4%B8%AD%E5%8E%9F%E5%A4%A7%E5%AD%B8%20%E4%B8%AD%E5%A3%A2"
    }
  ]
};

const avoidRestaurants = [
  {
    "name": "八方雲集 中壢中原店",
    "review": "整體評價偏低，部分顧客反映有漏單、出餐速度慢及餐點品質不佳的情況，因此暫不推薦。",
    "verified": false
  }
];
