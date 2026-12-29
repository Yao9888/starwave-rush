const continents = ["亚洲", "欧洲", "非洲", "北美洲", "南美洲", "大洋洲"];
const places = [
  [
    "中国",
    "昆明",
    "阿茗",
    "茶馆学徒",
    "我在翠湖边的茶馆上晚班。师傅说等我能蒙着眼认出三种茶，就把周五的茶席交给我。明晚愿意来当考官吗？",
    "中国传统制茶与饮茶习俗",
    "中国的茶既有冲泡也有煮饮。相关技艺可以通过家庭和师徒传承。按制法等划分，有绿、黄、黑、白、乌龙和红茶六大类。",
    "traditional-tea-processing-techniques-and-associated-social-practices-in-china-01884",
    "请他讲学茶往事",
    "留一桌茶友会",
  ],
  [
    "日本",
    "大阪",
    "晴子",
    "小餐馆二厨",
    "往年除夕，我只负责洗菜。今年母亲把年菜交给我做。她口头上说不插手，刚才还打电话问我高汤尝过没有。",
    "和食与新年",
    "和食涵盖食材生产、处理、准备与食用的知识和实践。尊重自然是其中的重要观念，新年庆祝尤其能体现这些传统。",
    "washoku-traditional-dietary-cultures-of-the-japanese-notably-for-the-celebration-of-the-new-year-00869",
    "问她最怕做砸哪道菜",
    "借出长桌，请家人试菜",
  ],
  [
    "意大利",
    "那不勒斯",
    "卢卡",
    "披萨学徒",
    "我在街角披萨店学徒。刚才散场的乐队来点夜宵，我第一次一个人守炉。忙完一看，他们给我留了张前排票。",
    "那不勒斯披萨师的技艺",
    "从准备面团到木柴炉烘烤，这项技艺包括四个阶段，师傅的旋转动作也是其中一部分。",
    "art-of-neapolitan-pizzaiuolo-00722",
    "听学徒讲手艺",
    "请师傅来做客",
  ],
  [
    "法国",
    "巴黎",
    "伊莲",
    "面包师",
    "我每天凌晨三点进面包房。今晚只跳一支舞就走，明早要赶在女儿上学前，把第一根长棍送到她手里。",
    "法国长棍面包",
    "制作中包含揉面、发酵、手工整形和烘烤等步骤。入炉前面团上的浅切口可以成为面包师的个人标记。",
    "baguette-bread-craft-knowledge-and-culture-01883",
    "聊聊割纹",
    "办街角早餐会",
  ],
  [
    "塞内加尔",
    "圣路易",
    "阿娃",
    "菜谱记录员",
    "我和表姐想把外婆的鱼饭写进家谱。可她记得要先煎鱼，我记得要先调汁。干脆周日各做一锅，请外婆尝尝。",
    "圣路易岛的鱼饭",
    "这种鱼饭源于圣路易岛的渔业社区。不同地区做法有别，常见食材包括鱼、碎米和时令蔬菜。",
    "ceebu-jn-the-culinary-art-of-senegal-01748",
    "记录家常菜谱",
    "借桌办分享会",
  ],
  [
    "埃塞俄比亚",
    "亚的斯亚贝巴",
    "塞拉姆",
    "摄影师",
    "整理旧底片时，我看见父亲年轻时站在广场边上。旁边的人我都不认识，想请老邻居们一起来认一认。",
    "十字架节的广场篝火",
    "在亚的斯亚贝巴的梅斯克尔广场，庆祝活动包括搭建锥形篝火堆，以绿草和花朵等装饰。这是宗教节庆的一部分。",
    "demera-bonfire-lighting-that-marks-the-end-of-the-annual-finding-of-the-true-holy-cross-of-jesus-christ-celebrations-00858",
    "听照片的故事",
    "办摄影展",
  ],
  [
    "墨西哥",
    "墨西哥城",
    "迭戈",
    "修琴师",
    "这把小提琴是我妹妹的。她明晚第一次跟乐队演出，怕琴声被小号盖住。今晚能借她五分钟试试音吗？",
    "墨西哥马里亚奇音乐",
    "传统乐队用弦乐器演奏。现代马里亚奇乐队可以同时使用小号、小提琴以及不同音域的吉他类乐器。",
    "mariachi-string-music-song-and-trumpet-00575",
    "听修琴故事",
    "邀请乐手试音",
  ],
  [
    "牙买加",
    "金斯敦",
    "马龙",
    "唱片店员",
    "唱片店要搬家了。我在柜子后面找到一张手写歌单，还是老店开门那天的。想在今晚把这些歌找齐。",
    "雷鬼的声音从哪来",
    "雷鬼兴起于金斯敦西部等地边缘群体的文化空间，融合了早期牙买加音乐和加勒比、北美与拉丁音乐等多种影响。",
    "reggae-music-of-jamaica-01398",
    "听老唱片",
    "办交换唱片夜",
  ],
  [
    "巴西",
    "萨尔瓦多",
    "比娅",
    "诗歌爱好者",
    "我把祖母赶集的故事写成诗，念到半路总抢拍。你能帮我打个拍子吗？我想下周念给她听。",
    "巴伊亚的圆圈桑巴",
    "巴伊亚州雷孔卡沃地区的圆圈桑巴融合音乐、舞蹈和诗歌。这一节庆形式在当地的发展可追溯到十七世纪。",
    "samba-de-roda-of-reconcavo-of-bahia-00101",
    "听她念诗",
    "组织节奏小聚",
  ],
  [
    "哥伦比亚",
    "巴兰基亚",
    "露西亚",
    "服装设计师",
    "舞团的衣服改了三次，转圈时裙摆总会碰到旁边的人。今晚我带了新样衣，想请两位舞者试一试。",
    "巴兰基亚狂欢节",
    "当地狂欢节在大斋期前的四天举行，汇集源自哥伦比亚不同文化群体的舞蹈和音乐表现形式。",
    "carnival-of-barranquilla-00051",
    "听她讲舞台服装",
    "请舞者来试装",
  ],
  [
    "新西兰",
    "惠灵顿",
    "玛雅",
    "天文馆讲解员",
    "天文馆今晚散场后，有位小朋友问我，明年再看星星时会记得今天吗？我答应帮他保管一封写给明年的信。",
    "毛利新年与星空",
    "毛利新年马塔里基是家人和社区聚会的时节，可以追思故人、庆祝当下，并为新的一年做打算。",
    "https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/matariki-maori-new-year/how-celebrate-matariki/how-celebrate",
    "写信给未来",
    "办星空分享夜",
  ],
  [
    "汤加",
    "努库阿洛法",
    "西奥",
    "合唱团员",
    "我负责带合唱团的新人进拍。上次排练，大家都盯着我的手，结果我自己先唱早了。今晚得再练一遍。",
    "拉卡拉卡歌舞",
    "这项表演结合编舞、演说、多声部歌唱与器乐，在汤加的一些重要庆典上可以见到。",
    "lakalaka-dances-and-sung-speeches-of-tonga-00072",
    "听排练笔记",
    "借场地排练",
  ],
];
const years = [
  [
    1,
    1993,
    "万维网软件开放",
    "4 月 30 日，欧洲核子研究中心把万维网软件置于公有领域。",
    "欧洲核子研究中心",
    "home.cern/science/computing/the-birth-of-the-web/",
    "社区网页征集店铺故事",
  ],
  [
    5,
    1997,
    "泰铢汇率制度调整",
    "7 月 2 日，泰国将汇率制度改为有管理的浮动汇率制。",
    "国际货币基金组织",
    "www.imf.org/en/News/Articles/2015/09/29/18/03/nb9712",
    "进口音箱报价变动",
  ],
  [
    11,
    2002,
    "欧元现金来了",
    "1 月 1 日，欧元纸币和硬币在 12 个国家投入使用，涉及约 3.08 亿人。",
    "欧洲中央银行",
    "www.ecb.europa.eu/euro/changeover/2002/html/index.en.html",
    "游客需要新版价目表",
  ],
  [
    17,
    2004,
    "火星迎来两辆探测车",
    "勇气号与机遇号先后在火星着陆，展开地表探测。",
    "美国国家航空航天局",
    "science.nasa.gov/3d-resources/mars-exploration-rover-spirit-and-opportunity/",
    "天文社想办红色星球夜",
  ],
  [
    23,
    2008,
    "金融风暴中的投行",
    "9 月，投资银行雷曼兄弟申请破产保护。",
    "美联储历史资料",
    "www.federalreservehistory.org/essays/support-for-specific-institutions",
    "商圈客人压缩娱乐预算",
  ],
  [
    29,
    2011,
    "日本东北大地震",
    "3 月 11 日，日本东北近海发生强震并引发海啸。美国地质调查局记录的震级为 9.1。",
    "美国地质调查局",
    "earthquake.usgs.gov/earthquakes/eventpage/usc0001xgp/impact",
    "街坊筹划应急物资互助站",
  ],
  [
    35,
    2015,
    "巴黎协定通过",
    "12 月 12 日，《巴黎协定》在巴黎举行的联合国气候变化大会上获得通过。",
    "联合国气候变化框架公约秘书处",
    "unfccc.int/process-and-meetings/the-paris-agreement",
    "老街征集节能灯改造方案",
  ],
  [
    41,
    2020,
    "全球公共卫生事件",
    "3 月 11 日，世界卫生组织将新冠疫情定性为大流行。",
    "世界卫生组织",
    "www.who.int/europe/emergencies/situations/COVID-19",
    "乐队筹备线上演出",
  ],
  [
    48,
    2022,
    "韦布望远镜首批科学图像",
    "7 月，韦布空间望远镜的首批科学图像公布。",
    "美国国家航空航天局",
    "science.nasa.gov/mission/webb/webbs-first-images/",
    "摄影社借墙办深空展",
  ],
  [
    55,
    2024,
    "北美日全食",
    "4 月 8 日，这次日全食的全食带经过墨西哥、美国和加拿大。",
    "美国国家航空航天局",
    "science.nasa.gov/eclipses/future-eclipses/eclipse-2024/",
    "摄影师带着旅途照片回店",
  ],
];
function era() {
  return years.filter((y) => y[0] <= s.night).length - 1;
}
function link(url, label) {
  return (
    "<details><summary>资料来源 · " +
    label +
    '</summary><input readonly aria-label="出处网址" value="' +
    url +
    '" onclick="this.select()"><small>点击选中，按 Ctrl+C 复制网址。游戏内不会跳转。</small></details>'
  );
}
function culture(j, visit = false) {
  let p = places[j],
    url = j === 10 ? p[7] : "https://ich.unesco.org/en/RL/" + p[7];
  panel(
    "街坊手账 · " + p[0] + " / " + p[1],
    "<h2>" +
      p[2] +
      " · " +
      p[3] +
      "</h2><p>「" +
      p[4] +
      "」 <small>虚构人物对白</small></p><article><em>文化资料　" +
      p[5] +
      "</em><p>" +
      p[6] +
      "</p>" +
      link(url, j === 10 ? "新西兰国家博物馆" : "联合国教科文组织") +
      "</article>" +
      (visit && !s.met.includes(j)
        ? "<p>本局接待 · 虚构奖励</p>" +
          btn(p[8] + " · 粉丝 +2", "meet(" + j + ",0)") +
          btn(p[9] + " · 两天客源 +2", "meet(" + j + ",1)")
        : btn("回到手账", "journal(2)")),
  );
}
function meet(j, a) {
  if (s.met.includes(j)) return;
  s.met.push(j);
  if (s.k === 7) s.fans++;
  if (!meta.album.includes(j)) meta.album.push(j);
  if (a) s.guests = Math.max(s.guests, s.night) + 2;
  else s.fans += 2;
  persist();
  closePanel();
  say("收录了" + places[j][2] + "的故事");
}
function archive(i) {
  let y = years[i],
    price = Math.ceil(1 + years[i][0] * 0.8);
  panel(
    y[1] + " 年 · " + y[2],
    "<article><em>历史记录</em><p>" +
      y[3] +
      "</p>" +
      link("https://" + y[5], y[4]) +
      "</article><p>架空街区 · " +
      y[6] +
      "</p><small>下列经营选择为虚构，不代表事件的真实后果。</small><p></p>" +
      (s.acts.includes(i)
        ? "已处理"
        : btn(
            "借出场地 · 花 ¥" + price + " 换 " + (i + 2) + " 粉丝",
            "respond(" + i + ",1)",
          ) + btn("帮忙宣传 · 两天客源 +1", "respond(" + i + ",0)")) +
      btn("回到世界年表", "journal(1)"),
  );
}
function respond(i, a) {
  if (s.acts.includes(i)) return;
  if (a && !spend(Math.ceil(1 + years[i][0] * 0.8))) {
    $("warning").innerText = "现金不足，可稍后处理";
    return;
  }
  if (a) {
    s.fans += i + 2;
    s.out += Math.ceil(1 + years[i][0] * 0.8);
  } else s.promo = Math.max(s.promo, s.night) + 2;
  s.acts.push(i);
  closePanel();
}
const sources = [
  "https://sjfw.mct.gov.cn/site/dataservice/culdetails?curId=10&id=35080",
  "https://www.ynxc.gov.cn/html/2024/ztxc_1016/3016031.html",
  "https://www.ynce.gov.cn/html/2016-12/3721.html",
  "https://www.mee.gov.cn/xxgk/hjyw/202108/t20210818_858234.shtml",
  "https://www.forestry.gov.cn/c/www/gghhmmcy/47868.jhtml",
  "https://www.ynxc.gov.cn/html/2024/ztxc_1014/3015912.html",
  "https://www.kansai-airport.or.jp/en/t1renovation/index.html",
  "https://whc.unesco.org/en/list/726",
  "https://cdn.paris.fr/paris/2024/06/14/paris_ra2023-deplacements-a-velo-7-pages-c0vf.pdf#page=4",
  "https://whc.unesco.org/uploads/nominations/956bis.pdf#page=1",
  "https://www.un.org/ohrlls/sites/www.un.org.ohrlls/files/lldcs_publications/transport-in-lldc-report-final_june-22_2017_high.pdf#page=16",
  "https://proyectos.sedema.cdmx.gob.mx/datos/storage/app/media/docpub/sedema/15-sedema-quinto-informe-de-trabajo.pdf#page=15",
  "https://data.unesco.org/explore/dataset/cce001/table/?flg=en-us",
  "https://www.unesco.org/sites/default/files/medias/fichiers/2025/01/Salvador_Monitoring_Report_2019.pdf#page=3",
  "https://ich.unesco.org/en/RL/carnival-of-barranquilla-00051?RL=00051&lang=en",
  "https://www.tepapa.govt.nz/assets/76067/1692680594-statement_of_intent_2014-18_0.pdf#page=21",
  null,
  "https://www.gg.gov.au/about-governor-general/governor-generals-program/visit-tonga-coronation-his-majesty-king-tupou-vi",
  "https://swt.yn.gov.cn/swxx/202605/t20260513_3218071.html",
  "https://mzzj.yn.gov.cn/html/2024/lvyoucujingeminzujiaowangjiaoliujiaorong_0315/53085.html",
  "https://www.unesco.org/sites/default/files/medias/fichiers/2025/01/Salvador_Monitoring_Report_2019.pdf#page=3",
  "https://www.yncaw.gov.cn/html/2024/jjcz_0424/121214.html",
  "https://www.mee.gov.cn/xxgk/hjyw/202110/t20211013_956425.shtml",
];

const homeFacts = [
  [
    0,
    1,
    1985,
    "冬天的老朋友",
    "1985 年 11 月，红嘴鸥首次大规模进入昆明城区越冬。后来，到翠湖和滇池看鸥成了许多市民冬天的习惯。",
    5,
    "云南网 · 云南省委党史研究室",
    "翠湖边的老摄影师借来一箱底片，想找一面墙办冬日影展。",
    "布置摄影墙",
  ],
  [
    0,
    7,
    1999,
    "世博园的花与庭院",
    "1999 年昆明世界园艺博览会的会址在今天的盘龙区。园内汇集了不同国家风格的庭院和园艺作品。",
    0,
    "文化和旅游部",
    "老园丁想办一场种子交换会，邻居们已经在门口排起了队。",
    "借花架办交换会",
  ],
  [
    0,
    18,
    2012,
    "第一趟地铁开往机场",
    "昆明最先投入运营的地铁线路是 6 号线一期，从东部客运站通往机场中心站。",
    1,
    "云南网 · 云南省委党史研究室",
    "赶完末班车的机场地勤想找一场晚些开演的音乐会。",
    "给夜班员工留座",
  ],
  [
    0,
    26,
    2016,
    "昆明南站迎来高铁",
    "12 月 28 日，沪昆客专昆明南至贵阳北段和云桂铁路昆明南至百色段通车运营，云南进入高铁时代。",
    2,
    "新华社",
    "外地乐手带着琴箱到站了，想和本地乐队合演一曲。",
    "接站办联演",
  ],
  [
    0,
    38,
    2021,
    "一份以昆明命名的宣言",
    "10 月 13 日，联合国生物多样性大会第一阶段高级别会议正式通过《昆明宣言》。",
    22,
    "生态环境部",
    "社区自然观察小组收集了湖畔鸟鸣，想在暖场时播放。",
    "筹备自然声音展",
  ],
  [
    0,
    46,
    2022,
    "斗南的花去了哪里",
    "这一年，斗南花卉产业园区的鲜切花交易量突破 110 亿枝。鲜花除了走公路，也可以搭飞机和高铁。",
    4,
    "国家林草局",
    "花商有一车没赶上发货的鲜花，想把门口布置成花廊。",
    "搭一座鲜花拱门",
  ],
  [
    0,
    55,
    2024,
    "教场中路的紫色花季",
    "4 月 12 日至 5 月 31 日，昆明五华区教场中路举办第六届蓝花楹文化艺术节。",
    21,
    "云南长安网",
    "沿街商家想在花季做一本散步地图，舞厅可以当最后一站。",
    "加入花路地图",
  ],
  [
    1,
    4,
    1994,
    "海上的新门户",
    "关西国际机场于 1994 年启用。",
    6,
    "关西国际机场",
    "第一批异地乐手想从机场直奔排练室。",
    "安排乐手接送",
  ],
  [
    2,
    5,
    1995,
    "历史中心入选世界遗产",
    "那不勒斯历史中心在 1995 年列入世界遗产名录。",
    7,
    "联合国教科文组织",
    "老城区的向导希望把一场音乐会加进步行路线。",
    "办老街音乐会",
  ],
  [
    3,
    14,
    2007,
    "骑车穿过巴黎",
    "巴黎的公共自行车服务于 2007 年 7 月 15 日启动。",
    8,
    "巴黎市政府",
    "骑行俱乐部提议在舞厅门口留一排车位。",
    "添置停车架",
  ],
  [
    4,
    8,
    2000,
    "圣路易岛入选世界遗产",
    "圣路易岛在 2000 年列入世界遗产名录。",
    9,
    "联合国教科文组织",
    "街坊想在店门口摆一张老城照片桌。",
    "征集家庭照片",
  ],
  [
    5,
    22,
    2015,
    "轻轨开进城市",
    "亚的斯亚贝巴的第一条轻轨线路于 2015 年 9 月启用。",
    10,
    "联合国",
    "乐队邀请沿线社区的舞者来聚会。",
    "办轻轨沿线联欢",
  ],
  [
    6,
    12,
    2005,
    "快速公交新线路",
    "墨西哥城快速公交系统于 2005 年 6 月 19 日开始运营。",
    11,
    "墨西哥城政府",
    "沿线通勤的乐迷希望周五能有一场早演。",
    "开通勤早场",
  ],
  [
    7,
    22,
    2015,
    "金斯敦的音乐名片",
    "金斯敦在 2015 年加入联合国教科文组织创意城市网络，所属领域为音乐。",
    12,
    "联合国教科文组织",
    "两家唱片店邀请你一起办交换夜。",
    "筹办唱片交换",
  ],
  [
    8,
    28,
    2017,
    "从萨尔瓦多到克拉科夫",
    "萨尔瓦多参加了在克拉科夫举办的创意城市网络音乐领域会议。",
    13,
    "联合国教科文组织 · 城市报告",
    "本地乐手想和远方同行互寄演出录音。",
    "制作现场录音",
  ],
  [
    9,
    16,
    2008,
    "舞步里的城市记忆",
    "巴兰基亚狂欢节在 2008 年列入人类非物质文化遗产代表作名录。",
    14,
    "联合国教科文组织",
    "服装师需要一块空地排练队形。",
    "开放排练场",
  ],
  [
    10,
    6,
    1998,
    "海滨的博物馆",
    "新西兰国家博物馆位于惠灵顿海滨的馆舍于 1998 年向公众开放。",
    15,
    "新西兰国家博物馆",
    "附近的学生想办一次逛展后的分享会。",
    "留一桌给学生",
  ],
  [
    11,
    22,
    2015,
    "首都的加冕典礼",
    "2015 年 7 月 4 日，图普六世的加冕典礼在努库阿洛法举行。",
    17,
    "澳大利亚总督府",
    "亲友从各地回到城里，合唱团想办一次重聚。",
    "提供排练场地",
  ],
];

const moreFacts = [
  [
    1,
    0,
    1583,
    "大阪城动工",
    "丰臣秀吉在石山本愿寺旧址开始兴建大阪城。",
    "https://www.osakacastle.net/pdf/leaflet/english_202510.pdf#page=2",
    "大阪城天守阁",
    "街区提案 · 借出橱窗展示古城模型。你愿意出一笔场地费，还是帮忙招募街坊？",
    "借出橱窗展示古城模型",
  ],
  [
    1,
    0,
    1665,
    "天守遭雷击",
    "大阪城天守在雷击引发的火灾中毁坏。",
    "https://www.osakacastle.net/pdf/leaflet/english_202510.pdf#page=2",
    "大阪城天守阁",
    "街区提案 · 请消防员来讲防火常识。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请消防员来讲防火常识",
  ],
  [
    1,
    0,
    1931,
    "天守重现",
    "在市民支持下，大阪城天守得以重建。",
    "https://www.osakacastle.net/pdf/leaflet/english_202510.pdf#page=2",
    "大阪城天守阁",
    "街区提案 · 邀请老居民讲重建往事。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请老居民讲重建往事",
  ],
  [
    1,
    0,
    1970,
    "世博会的夏天",
    "大阪世博会吸引约 6400 万人次参观。",
    "https://www.expo2025.or.jp/en/expo-archive/japanpavilion/assets/pdf/library-en-history-first-part.pdf#page=3",
    "日本国际博览会协会",
    "街区提案 · 举办世博门票交换会。你愿意出一笔场地费，还是帮忙招募街坊？",
    "举办世博门票交换会",
  ],
  [
    2,
    0,
    1600,
    "广场边的王宫",
    "联合国教科文组织在介绍那不勒斯历史中心时，将平民表决广场一侧的王宫追溯到这一年。",
    "https://whc.unesco.org/en/list/726",
    "联合国教科文组织",
    "街区提案 · 借墙展出王宫建筑速写。你愿意出一笔场地费，还是帮忙招募街坊？",
    "借墙展出王宫建筑速写",
  ],
  [
    2,
    0,
    1734,
    "波旁王朝时期",
    "从这一年起，那不勒斯在波旁王朝统治下进入新的发展阶段。",
    "https://whc.unesco.org/en/list/726",
    "联合国教科文组织",
    "街区提案 · 策划老城建筑导览。你愿意出一笔场地费，还是帮忙招募街坊？",
    "策划老城建筑导览",
  ],
  [
    2,
    0,
    1737,
    "圣卡洛剧院开幕",
    "圣卡洛剧院在这一年建成，并于 11 月 4 日迎来首演。",
    "https://www.teatrosancarlo.it/files/amministrazione_trasparente/Bilancio_2017.pdf#page=41",
    "圣卡洛剧院",
    "街区提案 · 邀请剧院乐手谈排练。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请剧院乐手谈排练",
  ],
  [
    2,
    0,
    2011,
    "遗产地图的新边界",
    "世界遗产委员会批准了那不勒斯历史中心的小幅边界调整。",
    "https://whc.unesco.org/en/list/0726/maps/",
    "联合国教科文组织",
    "街区提案 · 办一场新旧地图对照展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "办一场新旧地图对照展",
  ],
  [
    3,
    0,
    1875,
    "歌剧院亮灯",
    "巴黎加尼叶歌剧院于 1861 年动工，1875 年正式揭幕。",
    "https://catalogue.bnf.fr/ark%3A/12148/cb11938732z",
    "法国国家图书馆",
    "街区提案 · 请服装师讲后台故事。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请服装师讲后台故事",
  ],
  [
    3,
    0,
    1889,
    "埃菲尔铁塔落成",
    "铁塔从 1887 年开始建造，到 1889 年建成。",
    "https://www.toureiffel.paris/en/news/history-and-culture/15-essential-things-know-about-eiffel-tower",
    "埃菲尔铁塔官网",
    "街区提案 · 办老明信片展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "办老明信片展",
  ],
  [
    3,
    0,
    1900,
    "巴黎地铁一号线",
    "首条地铁线连接马约门和文森门。",
    "https://www.paris.fr/pages/le-metro-parisien-en-14-dates-16107",
    "巴黎市政府",
    "街区提案 · 推出地铁站名猜谜夜。你愿意出一笔场地费，还是帮忙招募街坊？",
    "推出地铁站名猜谜夜",
  ],
  [
    3,
    0,
    1910,
    "铁轨穿过塞纳河",
    "巴黎地铁在这一年实现了从塞纳河下穿越。",
    "https://www.paris.fr/pages/le-metro-parisien-en-14-dates-16107",
    "巴黎市政府",
    "街区提案 · 请左岸乐队和右岸舞者合演。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请左岸乐队和右岸舞者合演",
  ],
  [
    4,
    0,
    1659,
    "岛上的贸易据点",
    "法国人在圣路易岛建立殖民贸易据点，岛屿逐渐成为区域贸易中心。",
    "https://whc.unesco.org/pg.cfm?cid=31&id_site=956",
    "联合国教科文组织",
    "街区提案 · 筹办港口档案展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "筹办港口档案展",
  ],
  [
    4,
    0,
    1872,
    "殖民地首府",
    "圣路易开始担任当时塞内加尔的首府，直到 1957 年。",
    "https://whc.unesco.org/pg.cfm?cid=31&id_site=956",
    "联合国教科文组织",
    "街区提案 · 为老街口述史录音。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为老街口述史录音",
  ],
  [
    4,
    0,
    1897,
    "连接河岸的桥",
    "法德尔布桥于 10 月 19 日揭幕，后来成为圣路易的标志。",
    "https://whc.unesco.org/pg.cfm?cid=31&id_site=956",
    "联合国教科文组织",
    "街区提案 · 为桥两岸的居民办联欢会。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为桥两岸的居民办联欢会",
  ],
  [
    4,
    0,
    1957,
    "行政中心变迁",
    "圣路易在这一年结束了作为塞内加尔首府的时期。",
    "https://whc.unesco.org/pg.cfm?cid=31&id_site=956",
    "联合国教科文组织",
    "街区提案 · 展出街区老店招牌。你愿意出一笔场地费，还是帮忙招募街坊？",
    "展出街区老店招牌",
  ],
  [
    5,
    0,
    1961,
    "非洲大厅落成",
    "亚的斯亚贝巴的非洲大厅正式启用，后来多次承办非洲各国领导人的会议。",
    "https://africahall.uneca.org/node/6",
    "联合国非洲经济委员会",
    "街区提案 · 邀请建筑系学生办展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请建筑系学生办展",
  ],
  [
    5,
    0,
    1963,
    "非洲统一组织成立",
    "5 月 25 日，32 个已独立的非洲国家在这里成立非洲统一组织。",
    "https://statafric.au.int/sites/default/files/2025-11/pas_pocketbook2025_14_10_2025.pdf#page=13",
    "非洲联盟",
    "街区提案 · 为城市记忆录制多语讲述。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为城市记忆录制多语讲述",
  ],
  [
    5,
    0,
    2012,
    "非盟会议中心启用",
    "1 月 28 日，非盟会议中心在当地揭幕，其中的全体会议大厅可容纳 2500 人。",
    "https://au.int/sites/default/files/pressreleases/28946-pr-28_01_2012_18summit_pr_inauguration.pdf#page=1",
    "非洲联盟",
    "街区提案 · 为会务人员安排小型音乐会。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为会务人员安排小型音乐会",
  ],
  [
    5,
    0,
    2024,
    "非洲大厅重新开放",
    "翻修后的非洲大厅在 10 月 21 日重新启用，再次作为会议设施开放。",
    "https://documents.un.org/api/symbol/access?l=en&s=A%2F80%2F190&t=pdf#page=1",
    "联合国",
    "街区提案 · 借展修缮前后的建筑照片。你愿意出一笔场地费，还是帮忙招募街坊？",
    "借展修缮前后的建筑照片",
  ],
  [
    6,
    0,
    1902,
    "邮政宫动工",
    "市中心的新邮政宫开始兴建。",
    "https://centrohistorico.cdmx.gob.mx/storage/app/media/Km%20cero/KmCero150_Julio2021.pdf#page=20",
    "墨西哥城政府",
    "街区提案 · 开设一晚明信片邮局。你愿意出一笔场地费，还是帮忙招募街坊？",
    "开设一晚明信片邮局",
  ],
  [
    6,
    0,
    1904,
    "艺术宫奠基",
    "墨西哥城艺术宫的建设始于这一年，距正式揭幕还有三十年。",
    "https://inba.gob.mx/prensa/22803/efiartes2023",
    "墨西哥国家美术与文学研究院",
    "街区提案 · 展出剧场设计草图。你愿意出一笔场地费，还是帮忙招募街坊？",
    "展出剧场设计草图",
  ],
  [
    6,
    0,
    1934,
    "艺术宫开放",
    "9 月 29 日，艺术宫正式揭幕。",
    "https://inba.gob.mx/prensa/22803/efiartes2023",
    "墨西哥国家美术与文学研究院",
    "街区提案 · 邀请青年舞者演出。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请青年舞者演出",
  ],
  [
    6,
    0,
    1969,
    "地铁一号线开通",
    "9 月 4 日，墨西哥城地铁一号线投入运营。",
    "https://metro.cdmx.gob.mx/storage/app/media/Banners/aclaraciones170920/bases/anexo%20I/Doc_Act/especificacion-funcional-cbtc.pdf#page=19",
    "墨西哥城地铁",
    "街区提案 · 给沿线通勤者办一场早演。你愿意出一笔场地费，还是帮忙招募街坊？",
    "给沿线通勤者办一场早演",
  ],
  [
    7,
    0,
    1692,
    "海港对岸的新城",
    "皇家港地震后，一部分幸存者在海港对岸安顿下来，金斯敦由此发展起来。",
    "https://jis.gov.jm/information/parish-profiles/parish-profile-kingston",
    "牙买加政府新闻局",
    "街区提案 · 协助社区整理迁居故事。你愿意出一笔场地费，还是帮忙招募街坊？",
    "协助社区整理迁居故事",
  ],
  [
    7,
    0,
    1872,
    "首都迁至金斯敦",
    "牙买加的首都从西班牙镇迁至金斯敦。",
    "https://jis.gov.jm/celebration-for-countrys-capital/",
    "牙买加政府新闻局",
    "街区提案 · 邀请两地乐手同台。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请两地乐手同台",
  ],
  [
    7,
    0,
    1881,
    "德文大宅",
    "乔治·斯蒂贝尔在这一年建造了德文大宅。",
    "https://jis.gov.jm/photos-official-unveiling-of-the-george-stiebel-bust-at-devon-house/",
    "牙买加政府新闻局",
    "街区提案 · 举办老宅摄影展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "举办老宅摄影展",
  ],
  [
    7,
    0,
    1907,
    "重建家园",
    "金斯敦发生强烈地震，随后的火灾进一步加重了破坏。",
    "https://jis.gov.jm/earthquake-monument-timely-reminder/",
    "牙买加政府新闻局",
    "街区提案 · 为社区防灾互助会提供场地。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为社区防灾互助会提供场地",
  ],
  [
    8,
    0,
    1549,
    "海湾边的城市",
    "萨尔瓦多建于这一年，是巴西最早的首府。",
    "https://whc.unesco.org/en/list/309/",
    "联合国教科文组织",
    "街区提案 · 组织海湾步行导览。你愿意出一笔场地费，还是帮忙招募街坊？",
    "组织海湾步行导览",
  ],
  [
    8,
    0,
    1763,
    "首府时代结束",
    "萨尔瓦多作为巴西首府的时期在这一年结束。",
    "https://whc.unesco.org/en/list/309/",
    "联合国教科文组织",
    "街区提案 · 制作港口历史地图。你愿意出一笔场地费，还是帮忙招募街坊？",
    "制作港口历史地图",
  ],
  [
    8,
    0,
    1873,
    "上下城之间的电梯",
    "后来被称为拉塞尔达电梯的升降设施于 12 月启用，最初以液压系统运行。",
    "https://www.ba.gov.br/cultura/sites/site-secult/files/migracao_2024/arquivos/Image/SITEANTIGO/2010/07/Catalogo%20das%20Referencias%20Culturais%20do%20Centro%20Historico%20de%20Salvador.pdf#page=49",
    "巴伊亚州政府",
    "街区提案 · 为上下城居民办联欢会。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为上下城居民办联欢会",
  ],
  [
    8,
    0,
    1906,
    "升降设施电气化",
    "连接上下城的拉塞尔达电梯改用电力系统。",
    "https://www.ba.gov.br/cultura/sites/site-secult/files/migracao_2024/arquivos/Image/SITEANTIGO/2010/07/Catalogo%20das%20Referencias%20Culturais%20do%20Centro%20Historico%20de%20Salvador.pdf#page=49",
    "巴伊亚州政府",
    "街区提案 · 请工程师展示旧机械模型。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请工程师展示旧机械模型",
  ],
  [
    9,
    0,
    1813,
    "取得城镇地位",
    "4 月 7 日，巴兰基亚获得城镇称号。",
    "https://visit.barranquilla.gov.co/conoce-barranquilla",
    "巴兰基亚市政府",
    "街区提案 · 举办街坊庆典。你愿意出一笔场地费，还是帮忙招募街坊？",
    "举办街坊庆典",
  ],
  [
    9,
    0,
    1871,
    "加勒比沿岸的人口中心",
    "据当地历史研究引用的普查，巴兰基亚当时已是哥伦比亚加勒比沿岸人口最多的城市。",
    "https://babel.banrepcultural.org/digital/api/collection/p17054coll18/id/27/download#page=8",
    "哥伦比亚共和国银行文化资料库",
    "街区提案 · 请居民标记家族故乡。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请居民标记家族故乡",
  ],
  [
    9,
    0,
    1919,
    "从港口到天空",
    "哥伦比亚与德国合办的航空运输公司在巴兰基亚成立，后来发展为哥伦比亚航空。",
    "https://static.avianca.com/media/1006/informe-sosteniblidad-social-2016.pdf#page=30",
    "哥伦比亚航空",
    "街区提案 · 办飞行员照片展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "办飞行员照片展",
  ],
  [
    9,
    0,
    1936,
    "海运码头开幕",
    "12 月，博卡斯德塞尼萨河口工程和海运码头举行启用仪式。",
    "https://visit.barranquilla.gov.co/conoce-barranquilla",
    "巴兰基亚市政府",
    "街区提案 · 请码头工人讲海港生活。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请码头工人讲海港生活",
  ],
  [
    10,
    0,
    1865,
    "政府迁入惠灵顿",
    "新西兰中央政府迁入惠灵顿，这座城市成为首都。",
    "https://wellington.govt.nz/-/media/arts-and-culture/heritage/files/thematic-heritage-study.pdf#page=82",
    "惠灵顿市议会",
    "街区提案 · 邀请老街坊办地图展。你愿意出一笔场地费，还是帮忙招募街坊？",
    "邀请老街坊办地图展",
  ],
  [
    10,
    0,
    1902,
    "红色缆车的起点",
    "惠灵顿缆车线路正式开通，连接市中心与凯尔本一带。",
    "https://www.wellingtoncablecar.co.nz/about-cable-car",
    "惠灵顿缆车公司",
    "街区提案 · 为山上山下的乐队牵线。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为山上山下的乐队牵线",
  ],
  [
    10,
    0,
    1947,
    "市议会接手缆车",
    "缆车线路由惠灵顿市议会接手，成为公共客运体系的一部分。",
    "https://www.wellingtoncablecar.co.nz/about-cable-car",
    "惠灵顿缆车公司",
    "街区提案 · 请司机分享沿线旧事。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请司机分享沿线旧事",
  ],
  [
    10,
    0,
    2022,
    "毛利新年公共假日",
    "6 月 24 日，新西兰首次将马塔里基作为全国公共假日庆祝。",
    "https://www.employment.govt.nz/news-and-updates/new-zealand-celebrates-first-matariki-public-holiday",
    "新西兰就业部门",
    "街区提案 · 为街坊安排家庭聚会。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为街坊安排家庭聚会",
  ],
  [
    11,
    0,
    1967,
    "港口建成",
    "亚洲开发银行的交通资料将努库阿洛法主港的建设追溯到 1967 年。",
    "https://www.adb.org/sites/default/files/institutional-document/800836/pacific-transport-update-2022.pdf#page=45",
    "亚洲开发银行",
    "街区提案 · 请老船员讲码头往事。你愿意出一笔场地费，还是帮忙招募街坊？",
    "请老船员讲码头往事",
  ],
  [
    11,
    0,
    2020,
    "码头改造获支持",
    "亚洲开发银行批准为努库阿洛法港升级项目提供 4500 万美元赠款。",
    "https://www.adb.org/news/adb-approves-45-million-grant-upgrade-tonga-international-port",
    "亚洲开发银行",
    "街区提案 · 为港口工人办一场晚演。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为港口工人办一场晚演",
  ],
  [
    11,
    0,
    2022,
    "港口升级动工",
    "10 月 26 日，汤加政府和亚洲开发银行参加了港口升级工程的动工仪式。",
    "https://www.adb.org/news/adb-tonga-initiate-groundbreaking-nukualofa-port-upgrade",
    "亚洲开发银行",
    "街区提案 · 为工程人员留出休息区。你愿意出一笔场地费，还是帮忙招募街坊？",
    "为工程人员留出休息区",
  ],
  [
    11,
    0,
    2024,
    "三号系泊墩交接",
    "2 月 27 日，港口升级工程的三号系泊墩举行交接仪式。系泊墩用于系住船舶。",
    "https://www.adb.org/news/adb-tonga-handover-main-mooring-dolphin-part-climate-resilient-upgrades-international-port",
    "亚洲开发银行",
    "街区提案 · 借出展板介绍港口设施。你愿意出一笔场地费，还是帮忙招募街坊？",
    "借出展板介绍港口设施",
  ],
];
for (let row of moreFacts) {
  row[5] = sources.push(row[5]) - 1;
  homeFacts.push(row);
}
const zoneList = [
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Europe/Rome",
  "Europe/Paris",
  "Africa/Dakar",
  "Africa/Addis_Ababa",
  "America/Mexico_City",
  "America/Jamaica",
  "America/Bahia",
  "America/Bogota",
  "Pacific/Auckland",
  "Pacific/Tongatapu",
];
const clocks = zoneList.map(
  (timeZone) =>
    new Intl.DateTimeFormat("zh-CN", {
      timeZone,
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }),
);
function realTime() {
  if (s.loc < 0) return;
  let msg = places[s.loc][1] + "当地 " + clocks[s.loc].format(new Date());
  $("liveclock").textContent = msg;
  if ($("real")) $("real").textContent = msg;
}
setInterval(realTime, 1000);
let routeId = "",
  articles = [];
function readingList() {
  let key = s.seed + "-" + s.loc;
  if (key === routeId) return articles;
  routeId = key;
  let pool = homeFacts
    .map((v, i) => [[...v], i])
    .filter(([v]) => v[0] === s.loc);
  let slots = s.loc === 0 ? [1, 10, 22, 35, 51] : [1, 14, 30, 49];
  pool.splice((s.seed + s.loc) % pool.length, 1);
  if (s.loc === 0) pool.splice(rand(603) % pool.length, 1);
  articles = pool
    .sort((a, b) => a[0][2] - b[0][2])
    .map(([v, i], k) => {
      v[1] = slots[k];
      return [v, i];
    });
  return articles;
}
function localCard(i) {
  let [id, day, year, title, desc, url, source, story, act] =
      readingList().find((a) => a[1] === i)[0],
    fee = Math.ceil(1 + day * 0.8);
  panel(
    year + " · " + title,
    "<article><em>" +
      places[id][1] +
      " / 本地史料</em><p>" +
      desc +
      "</p>" +
      link(sources[url], source) +
      "</article><p><b>虚构街坊故事</b></p><p>" +
      story +
      "</p>" +
      (s.local.includes(i)
        ? "<em>已参与 · 谢谢你帮忙</em>"
        : btn(
            act + " · ¥" + fee + " / 粉丝 +" + (3 + Math.floor(day / 5)),
            "localAct(" + i + ",1)",
          ) + btn("帮忙贴海报 · 两个营业日客源 +1", "localAct(" + i + ",0)")) +
      btn("回到本城年鉴", "journal()"),
  );
}
function localAct(i, a) {
  let d = readingList().find((a) => a[1] === i)[0][1],
    fee = Math.ceil(1 + d * 0.8);
  if (s.local.includes(i)) return;
  if (a) {
    if (!spend(fee)) {
      $("warning").innerText = "现金不足，稍后再来吧";
      return;
    }
    s.out += fee;
    s.fans += 3 + Math.floor(d / 5);
  } else s.promo = Math.max(s.promo, s.night) + 2;
  s.local.push(i);
  closePanel();
  say("已参与 · " + homeFacts[i][3]);
}
function journal(section = 0) {
  let p = places[s.loc],
    news = readingList(),
    next = news.find(([v]) => s.night < v[1]);
  let header =
    '<div id="real"></div><nav>' +
    ["本城", "世界", "手账"]
      .map(
        (a, i) =>
          '<button style="text-align:center" class="' +
          (section === i ? "on" : "") +
          '" onclick="journal(' +
          i +
          ')">' +
          a +
          "</button>",
      )
      .join("") +
    "</nav>";
  let body =
    section === 0
      ? '<p class="smallnote">本局精选 ' +
        news.length +
        " 条 · 换局号可读到其他篇章</p>" +
        news
          .filter(([v]) => v[1] <= s.night)
          .reverse()
          .map(([v, i]) =>
            btn(
              v[2] + "　" + v[3] + (s.local.includes(i) ? " ✓" : " ✦"),
              "localCard(" + i + ")",
            ),
          )
          .join("") +
        (next
          ? "<p><small>下一条城市记录 · 第 " + next[0][1] + " 日</small></p>"
          : "") +
        "<h3>当地生活</h3>" +
        btn(p[5] + " →", "culture(" + s.loc + ",true)") +
        "<p>" +
        p[2] +
        "说：「" +
        p[4] +
        "」</p><small>街坊是虚构人物。不同城市的人文资料附有出处。</small>"
      : section === 1
        ? years
            .slice(0, era() + 1)
            .map((y, i) =>
              btn(
                y[1] + " " + y[2] + (s.acts.includes(i) ? " ✓" : " ✦"),
                "archive(" + i + ")",
              ),
            )
            .reverse()
            .join("")
        : "<h3>人物手账 · " +
          meta.album.length +
          " / 12</h3><small>点舞池中带星标的人听故事，完成接待可跨局收藏。</small><p></p>" +
          meta.album
            .map((i) =>
              btn(places[i][0] + " · " + places[i][2], "culture(" + i + ")"),
            )
            .join("");
  panel(p[1] + " · 城市年鉴", header + body);
  realTime();
}
