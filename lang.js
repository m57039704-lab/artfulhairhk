(function () {
  const STORAGE_KEY = 'artful_lang';
  const LANGS = [
    { code: 'zh-Hant' },
    { code: 'zh-Hans' },
    { code: 'en' }
  ];

  const DICT = {
    "首頁": { "zh-Hans": "首页", "en": "Home" },
    "服務": { "zh-Hans": "服务", "en": "Services" },
    "作品": { "zh-Hans": "作品", "en": "Portfolio" },
    "AI 評估": { "zh-Hans": "AI 评估", "en": "AI Assessment" },
    "預約": { "zh-Hans": "预约", "en": "Booking" },
    "Royce": { "zh-Hans": "Royce", "en": "Royce" },

    "Artful Hair｜Hong Kong": { "zh-Hans": "Artful Hair｜Hong Kong", "en": "Artful Hair | Hong Kong" },
    "Royce｜Artful Hair": { "zh-Hans": "Royce｜Artful Hair", "en": "Royce | Artful Hair" },
    "服務與收費｜Artful Hair": { "zh-Hans": "服务与收费｜Artful Hair", "en": "Services & Pricing | Artful Hair" },
    "作品｜Artful Hair": { "zh-Hans": "作品｜Artful Hair", "en": "Portfolio | Artful Hair" },
    "AI 髮型參考｜Artful Hair": { "zh-Hans": "AI 发型参考｜Artful Hair", "en": "AI Hair Reference | Artful Hair" },
    "預約｜Artful Hair": { "zh-Hans": "预约｜Artful Hair", "en": "Booking | Artful Hair" },

    "© Artful Hair Hong Kong｜中環區": { "zh-Hans": "© Artful Hair Hong Kong｜中环区", "en": "© Artful Hair Hong Kong | Central" },
    "© Artful Hair Hong Kong｜WhatsApp：+852 9637 4739": { "zh-Hans": "© Artful Hair Hong Kong｜WhatsApp：+852 9637 4739", "en": "© Artful Hair Hong Kong | WhatsApp: +852 9637 4739" },
    "© Artful Hair Hong Kong": { "zh-Hans": "© Artful Hair Hong Kong", "en": "© Artful Hair Hong Kong" },

    "Artful Hair｜按頭型同日常打理設計髮型": { "zh-Hans": "Artful Hair｜按头型同日常打理设计发型", "en": "Artful Hair | Hairstyles designed around your face shape and daily routine" },
    "剪髮、染髮、電髮同直療，由 Royce 親自處理。融合歐美結構與日韓線條，重視輪廓、層次同返屋企後嘅整理效果。": { "zh-Hans": "剪发、染发、电发同直疗，由 Royce 亲自处理。融合欧美结构与日韩线条，重视轮廓、层次同返屋企后嘅整理效果。", "en": "Haircut, colour, perm and straightening by Royce. Blending Western structure with Japanese-Korean lines, focusing on silhouette, layers and easy styling at home." },
    "立即預約": { "zh-Hans": "立即预约", "en": "Book Now" },
    "查看服務收費": { "zh-Hans": "查看服务收费", "en": "View Services & Prices" },
    "Artful Hair Hong Kong": { "zh-Hans": "Artful Hair Hong Kong", "en": "Artful Hair Hong Kong" },

    "有 23 年美髮實戰經驗，專注於兼具結構感與日常易打理度的個人化髮型設計。": { "zh-Hans": "有 23 年美发实战经验，专注于兼具结构感与日常易打理度的个人化发型设计。", "en": "With 23 years of hands-on hairdressing experience, Royce focuses on personalised hairstyles that balance structure and everyday wearability." },
    "：赴英國沙宣（Vidal Sassoon）進修，奠定精準英式剪裁基礎。": { "zh-Hans": "：赴英国沙宣（Vidal Sassoon）进修，奠定精准英式剪裁基础。", "en": ": Trained at Vidal Sassoon in the UK, building a foundation in precise British cutting." },
    "：前往澳洲工作，累積跨國髮質處理與造型經驗。": { "zh-Hans": "：前往澳洲工作，累积跨国发质处理与造型经验。", "en": ": Worked in Australia, gaining international experience with different hair types and styling." },
    "：積極參與本地技術研討及日韓染燙交流，緊貼亞洲髮質護理與色調趨勢。": { "zh-Hans": "：积极参与本地技术研讨及日韩染烫交流，紧贴亚洲发质护理与色调趋势。", "en": ": Actively joins local technical seminars and Japanese-Korean colour and perm exchanges, staying close to Asian hair-care and colour trends." },
    "從頭型比例分析、髮質評估到細節調整，堅持以專業判斷與耐心溝通，為每位客人打造耐看、好整理的專屬造型。": { "zh-Hans": "从头型比例分析、发质评估到细节调整，坚持以专业判断与耐心沟通，为每位客人打造耐看、好整理的专属造型。", "en": "From head-shape proportion analysis and hair assessment to detailed refinement, Royce uses professional judgement and patient communication to create timeless, easy-to-manage looks for every client." },
    "WhatsApp 預約 Royce": { "zh-Hans": "WhatsApp 预约 Royce", "en": "Book Royce on WhatsApp" },
    "Royce 照片準備中": { "zh-Hans": "Royce 照片准备中", "en": "Royce photo is being prepared" },

    "服務與收費": { "zh-Hans": "服务与收费", "en": "Services & Pricing" },
    "剪髮、染髮、電髮同直療均由 Royce 親自處理；收費按長度、髮量、髮質同電染歷史調整。": { "zh-Hans": "剪发、染发、电发同直疗均由 Royce 亲自处理；收费按长度、发量、发质同电染历史调整。", "en": "Haircut, colour, perm and straightening are all handled by Royce. Pricing is adjusted according to length, density, hair condition and previous chemical treatments." },
    "首單限定｜首次通過 WhatsApp 預約": { "zh-Hans": "首单限定｜首次通过 WhatsApp 预约", "en": "First-order offer | Book for the first time via WhatsApp" },
    "全單 30% 折扣及送一次洗剪服務": { "zh-Hans": "全单 30% 折扣及送一次洗剪服务", "en": "30% off the entire bill plus one complimentary wash-and-cut service" },

    "洗剪造型服務｜融合歐美結構與日韓線條": { "zh-Hans": "洗剪造型服务｜融合欧美结构与日韩线条", "en": "Wash, Cut & Style | Western structure with Japanese-Korean lines" },
    "一個啱自己嘅髮型，唔止係離開髮廊嗰一刻靚，返到屋企自己吹乾都一樣順服有型。": { "zh-Hans": "一个啱自己嘅发型，唔止系离开发廊嗰一刻靓，返到屋企自己吹干都一样顺服有型。", "en": "A hairstyle that suits you should look good not only when you leave the salon, but also after you blow-dry it at home." },
    "有 23 年美髮實戰經驗，專注於兼具結構感與日常易打理度的個人化髮型設計。2009 年：赴英國沙宣（Vidal Sassoon）進修，奠定精準英式剪裁基礎；2013 年：前往澳洲工作，累積跨國髮質處理與造型經驗；近年持續：積極參與本地技術研討及日韓染燙交流，緊貼亞洲髮質護理與色調趨勢。從頭型比例分析、髮質評估到細節調整，堅持以專業判斷與耐心溝通，為每位客人打造耐看、好整理的專屬造型。": { "zh-Hans": "有 23 年美发实战经验，专注于兼具结构感与日常易打理度的个人化发型设计。2009 年：赴英国沙宣（Vidal Sassoon）进修，奠定精准英式剪裁基础；2013 年：前往澳洲工作，累积跨国发质处理与造型经验；近年持续：积极参与本地技术研讨及日韩染烫交流，紧贴亚洲发质护理与色调趋势。从头型比例分析、发质评估到细节调整，坚持以专业判断与耐心沟通，为每位客人打造耐看、好整理的专属造型。", "en": "With 23 years of hands-on hairdressing experience, Royce focuses on personalised hairstyles that balance structure and everyday wearability. In 2009, he trained at Vidal Sassoon in the UK, building a foundation in precise British cutting. In 2013, he worked in Australia, gaining international experience with different hair types and styling. In recent years, he has continued to join local technical seminars and Japanese-Korean colour and perm exchanges, staying close to Asian hair-care and colour trends. From head-shape proportion analysis and hair assessment to detailed refinement, Royce uses professional judgement and patient communication to create timeless, easy-to-manage looks for every client." },
    "服務重點": { "zh-Hans": "服务重点", "en": "Service highlights" },
    "個人化輪廓分析：": { "zh-Hans": "个人化轮廓分析：", "en": "Personalised silhouette analysis: " },
    "落剪前先了解面型、髮質、髮旋位置同日常習慣。": { "zh-Hans": "落剪前先了解面型、发质、发旋位置同日常习惯。", "en": "Before cutting, we assess your face shape, hair texture, whorl position and daily habits." },
    "歐美 × 日韓混合剪裁：": { "zh-Hans": "欧美 × 日韩混合剪裁：", "en": "Western × Japanese-Korean hybrid cutting: " },
    "以精準結構撐起頭型飽滿度，再細緻處理層次。": { "zh-Hans": "以精准结构撑起头型饱满度，再细致处理层次。", "en": "Precise structure creates fullness in the head shape, followed by detailed layering." },
    "精剪瀏海設計：": { "zh-Hans": "精剪刘海设计：", "en": "Precision fringe design: " },
    "按整體輪廓設計適合嘅瀏海。": { "zh-Hans": "按整体轮廓设计适合嘅刘海。", "en": "A fringe designed to suit your overall silhouette." },
    "基礎洗護與日常吹整教學：": { "zh-Hans": "基础洗护与日常吹整教学：", "en": "Basic wash-care and daily blow-dry guidance: " },
    "完成後教你返屋企點樣整理。": { "zh-Hans": "完成后教你返屋企点样整理。", "en": "You will learn how to style it at home after the service." },
    "短髮剪髮": { "zh-Hans": "短发剪发", "en": "Short haircut" },
    "中髮剪髮": { "zh-Hans": "中发剪发", "en": "Medium haircut" },
    "長髮剪髮": { "zh-Hans": "长发剪发", "en": "Long haircut" },
    "剪髮 / 洗剪造型（男士及女士統一）": { "zh-Hans": "剪发 / 洗剪造型（男士及女士统一）", "en": "Haircut / Wash, cut & style (same price for men and women)" },
    "實際收費會因髮量、髮質、漂染受損程度及造型難度調整，以現場評估為準。": { "zh-Hans": "实际收费会因发量、发质、漂染受损程度及造型难度调整，以现场评估为准。", "en": "The final price may vary according to hair density, condition, bleach damage and styling complexity, and is subject to an on-site assessment." },

    "染髮｜韓國潮流、歐美 Highlights 同 Balayage": { "zh-Hans": "染发｜韩国潮流、欧美 Highlights 同 Balayage", "en": "Hair Colour | Korean trends, Western Highlights and Balayage" },
    "好嘅髮色唔止跟潮流，更要襯到你嘅膚色同髮質。染髮前，髮型師會先評估你嘅底色、過往漂染紀錄同日常造型習慣，再調配出褪色後依然自然耐睇嘅專屬配方。": { "zh-Hans": "好嘅发色唔止跟潮流，更要衬到你嘅肤色同发质。染发前，发型师会先评估你嘅底色、过往漂染记录同日常造型习惯，再调配出褪色后依然自然耐看嘅专属配方。", "en": "A great hair colour should not only follow trends, but also complement your skin tone and hair condition. Before colouring, Royce assesses your base colour, previous bleach history and daily styling habits, then creates a personalised formula that remains natural and flattering as it fades." },
    "韓國潮流染髮：": { "zh-Hans": "韩国潮流染发：", "en": "Korean trend colour: " },
    "主打柔和透明感同顯白效果，例如霧感奶茶啡、冷灰棕等色調，令整體氣色更乾淨柔和，素顏或者淡妝都好易駕馭。": { "zh-Hans": "主打柔和透明感同显白效果，例如雾感奶茶啡、冷灰棕等色调，令整体气色更干净柔和，素颜或者淡妆都好易驾驭。", "en": "Focuses on soft transparency and a brightening effect, such as misty milk-tea brown and cool grey-brown, for a clean, gentle complexion that works with minimal or no makeup." },
    "歐美 Highlights 挑染：": { "zh-Hans": "欧美 Highlights 挑染：", "en": "Western Highlights: " },
    "透過細緻分區同深淺對比，為頭髮加入立體光影同動感，紮起馬尾或者夾微捲都特別有層次。": { "zh-Hans": "透过细致分区同深浅对比，为头发加入立体光影同动感，扎起马尾或者夹微卷都特别有层次。", "en": "Fine sectioning and light-dark contrast add dimension and movement, making ponytails and soft curls look especially layered." },
    "歐美 Balayage 手刷染：": { "zh-Hans": "欧美 Balayage 手刷染：", "en": "Western Balayage: " },
    "以漸層手刷方式由深至淺自然過渡，髮根位銜接柔和，就算頭髮生返長都唔會出現明顯斷層，打理更輕鬆。": { "zh-Hans": "以渐层手刷方式由深至浅自然过渡，发根位衔接柔和，就算头发生返长都唔会出现明显断层，打理更轻松。", "en": "Hand-painted gradient transitions from dark to light with soft root blending, so regrowth does not create a harsh line and maintenance is easier." },
    "專業 Touch Up 補染：": { "zh-Hans": "专业 Touch Up 补染：", "en": "Professional touch-up: " },
    "針對新生髮根或者褪色位置作精準補色同重新銜接，減低重複全頭漂染嘅負擔，延續髮色質感同光澤。": { "zh-Hans": "针对新生发根或者褪色位置作精准补色同重新衔接，减低重复全头漂染嘅负担，延续发色质感同光泽。", "en": "Targets new roots or faded areas with precise colour correction and blending, reducing the need for repeated full-head bleaching while preserving texture and shine." },
    "短髮染髮": { "zh-Hans": "短发染发", "en": "Short hair colour" },
    "中髮染髮": { "zh-Hans": "中发染发", "en": "Medium hair colour" },
    "長髮染髮": { "zh-Hans": "长发染发", "en": "Long hair colour" },
    "S 短髮（耳上）": { "zh-Hans": "S 短发（耳上）", "en": "S Short (above ears)" },
    "M 中髮（耳下至肩上）": { "zh-Hans": "M 中发（耳下至肩上）", "en": "M Medium (below ears to shoulders)" },
    "L 長髮（肩下至胸上）": { "zh-Hans": "L 长发（肩下至胸上）", "en": "L Long (below shoulders to upper chest)" },
    "XL 超長髮（胸下）": { "zh-Hans": "XL 超长发（胸下）", "en": "XL Extra long (below chest)" },
    "染髮長度收費標準｜價格以港幣計": { "zh-Hans": "染发长度收费标准｜价格以港币计", "en": "Colour length pricing guide | Prices in HKD" },

    "數碼電髮與直療｜留低彈性同光澤，唔止係改變形狀": { "zh-Hans": "数码电发与直疗｜留低弹性同光泽，唔止系改变形状", "en": "Digital Perm & Straightening | Bounce and shine, not just a shape change" },
    "好多客人坐低第一句都會問：「我呢種髮質電唔電得？做直療會唔會好貼？」其實無論係想增加捲度定收服毛躁，決定效果耐唔耐睇嘅核心，係操作前對髮絲彈性、吸水性同過往電染歷史嘅判斷。所有數碼電髮及直療療程，均由擁有 23 年實戰經驗、曾赴日韓交流及具備海外工作背景嘅 Royce 親自處理，將日韓講求通透輕盈嘅線條設計，配合香港潮濕多雨嘅日常打理需要。": { "zh-Hans": "好多客人坐低第一句都会问：「我呢种发质电唔电得？做直疗会唔会好贴？」其实无论系想增加卷度定收服毛躁，决定效果耐唔耐看嘅核心，系操作前对发丝弹性、吸水性同过往电染历史嘅判断。所有数码电发及直疗疗程，均由拥有 23 年实战经验、曾赴日韩交流及具备海外工作背景嘅 Royce 亲自处理，将日韩讲求通透轻盈嘅线条设计，配合香港潮湿多雨嘅日常打理需要。", "en": "Many clients ask first: “Can my hair type be permed? Will straightening look too flat?” Whether you want more curl or to control frizz, the key to a long-lasting result is assessing hair elasticity, porosity and previous chemical history before treatment. All digital perm and straightening services are personally handled by Royce, who has 23 years of practical experience, training in Japan and Korea, and overseas work experience. He combines airy, lightweight Japanese-Korean lines with practical styling for Hong Kong’s humid and rainy climate." },
    "數碼電髮：為平面輪廓加入自然律動": { "zh-Hans": "数码电发：为平面轮廓加入自然律动", "en": "Digital perm: natural movement for a flat silhouette" },
    "數碼電髮嘅優勢在於定型力穩定，吹乾之後捲度會自然收緊成形，唔需要每日花時間用電棒捲。處理時會按健康髮根、曾染燙嘅髮中同較脆弱嘅髮尾分段落藥，嚴格控制軟化程度同加熱溫度。做出嚟嘅效果唔係生硬細捲，而係有空氣感、容易撥鬆嘅柔和弧度，啱晒細軟扁塌或想修飾面型比例嘅髮質。": { "zh-Hans": "数码电发嘅优势在于定型力稳定，吹干之后卷度会自然收紧成形，唔需要每日花时间用电棒卷。处理时会按健康发根、曾染烫嘅发中同较脆弱嘅发尾分段落药，严格控制软化程度同加热温度。做出嚟嘅效果唔系生硬细卷，而系有空气感、容易拨松嘅柔和弧度，啱晒细软扁塌或想修饰面型比例嘅发质。", "en": "Digital perm offers stable shaping: the curls set naturally as the hair dries, so you do not need to use a curling iron every day. During treatment, products are applied in sections according to healthy roots, previously coloured or permed mid-lengths and more fragile ends, with careful control of softening and heat. The result is not stiff, tight curls, but airy, easily loosened soft waves—ideal for fine, flat hair or for balancing face proportions." },
    "直療：收服毛躁，同時保留垂墜感": { "zh-Hans": "直疗：收服毛躁，同时保留垂坠感", "en": "Straightening: control frizz while keeping natural fall" },
    "香港濕度高，天生捲、外層飛散或者長期受熱受損嘅頭髮，一走出街好易蓬鬆打結。直療著重撫平毛鱗片並補充髮絲韌度，重點係「順」而唔係「死直」。完成後髮根依然保留自然鬆度，髮尾唔會僵硬外翹，髮面多咗一層乾淨光澤，朝早起身簡單吹順已經整齊貼服。": { "zh-Hans": "香港湿度高，天生卷、外层飞散或者长期受热受损嘅头发，一走出街好易蓬松打结。直疗着重抚平毛鳞片并补充发丝韧度，重点系「顺」而唔系「死直」。完成后发根依然保留自然松度，发尾唔会僵硬外翘，发面多咗一层干净光泽，朝早起身简单吹顺已经整齐贴服。", "en": "Hong Kong’s high humidity can make naturally curly, flyaway or heat-damaged hair puff up and tangle as soon as you go outside. Straightening smooths the cuticle and strengthens the hair fibre, focusing on “smooth” rather than “flat and rigid”. The roots retain natural lift, the ends do not flip stiffly, and the hair gains a clean shine. A simple blow-dry in the morning is enough for a neat, polished look." },
    "唔一定要二選一": { "zh-Hans": "唔一定要二选一", "en": "You do not have to choose just one" },
    "每個人頭上唔同位置嘅髮質同髮流都唔一樣。療程開始前會先做一對一評估，如有需要，亦可以上段做直療控制蓬鬆毛躁、下段配合數碼電髮做出微捲或內彎，令成個髮型喺往後幾個月長長嘅過程入面依然自然順眼。": { "zh-Hans": "每个人头上唔同位置嘅发质同发流都唔一样。疗程开始前会先做一对一评估，如有需要，亦可以上段做直疗控制蓬松毛躁、下段配合数码电发做出微卷或内弯，令成个发型喺往后几个月长长嘅过程入面依然自然顺眼。", "en": "Hair texture and growth direction vary across different areas of the head. A one-to-one assessment is carried out before treatment. If needed, the upper section can be straightened to control puffiness and frizz, while the lower section receives a digital perm for soft waves or inward curves, keeping the style natural as the hair grows over the following months." },
    "短髮電髮": { "zh-Hans": "短发电发", "en": "Short perm" },
    "中髮電髮": { "zh-Hans": "中发电发", "en": "Medium perm" },
    "長髮電髮": { "zh-Hans": "长发电发", "en": "Long perm" },
    "電髮長度收費標準｜價格以港幣計": { "zh-Hans": "电发长度收费标准｜价格以港币计", "en": "Perm length pricing guide | Prices in HKD" },

    "常見問題": { "zh-Hans": "常见问题", "en": "Frequently asked questions" },
    "男士剪髮都有做嗎？": { "zh-Hans": "男士剪发都有做吗？", "en": "Do you offer men’s haircuts?" },
    "有。會按面型、頭骨同日常打理習慣設計。": { "zh-Hans": "有。会按面型、头骨同日常打理习惯设计。", "en": "Yes. Styles are designed around face shape, head structure and daily styling habits." },
    "點解剪完第一日好睇，洗完頭就打回原形？": { "zh-Hans": "点解剪完第一日好睇，洗完头就打回原形？", "en": "Why does the haircut look great on day one but lose its shape after washing?" },
    "通常同結構、髮流同日常吹整有關，剪裁時會考慮頭骨、髮旋同生長方向。": { "zh-Hans": "通常同结构、发流同日常吹整有关，剪裁时会考虑头骨、发旋同生长方向。", "en": "This is usually related to structure, hair flow and daily blow-drying. The cut takes head shape, whorls and growth direction into account." },
    "染燙後髮質受損點處理？": { "zh-Hans": "染烫后发质受损点处理？", "en": "How should damaged hair after colouring or perming be treated?" },
    "先評估髮絲彈性、吸水性、漂染同電燙記錄，再決定護理、修剪或者暫停化學處理。": { "zh-Hans": "先评估发丝弹性、吸水性、漂染同电烫记录，再决定护理、修剪或者暂停化学处理。", "en": "We first assess hair elasticity, porosity, bleach history and previous perm/colour treatments, then decide whether care, trimming or a break from chemical services is needed." },

    "剪髮、染髮同電髮作品。": { "zh-Hans": "剪发、染发同电发作品。", "en": "Haircut, colour and perm portfolio." },
    "全部": { "zh-Hans": "全部", "en": "All" },
    "剪髮": { "zh-Hans": "剪发", "en": "Haircut" },
    "染髮": { "zh-Hans": "染发", "en": "Colour" },
    "電髮": { "zh-Hans": "电发", "en": "Perm" },
    "剪髮作品": { "zh-Hans": "剪发作品", "en": "Haircut work" },
    "男士短髮、漸層側邊": { "zh-Hans": "男士短发、渐变侧边", "en": "Men’s short hair with faded sides" },
    "男士中長層次剪髮": { "zh-Hans": "男士中长层次剪发", "en": "Men’s medium-long layered haircut" },
    "女生短髮波波頭、層次剪": { "zh-Hans": "女生短发波波头、层次剪", "en": "Women’s short bob with layered cut" },
    "染髮作品": { "zh-Hans": "染发作品", "en": "Hair colour work" },
    "長髮 Balayage、淺挑染": { "zh-Hans": "长发 Balayage、浅挑染", "en": "Long hair Balayage with light highlights" },
    "霧灰紫、全頭淺色調": { "zh-Hans": "雾灰紫、全头浅色调", "en": "Misty grey-purple, full-head light tone" },
    "電髮作品": { "zh-Hans": "电发作品", "en": "Perm work" },
    "男士短捲髮": { "zh-Hans": "男士短卷发", "en": "Men’s short curly perm" },
    "長髮大波浪": { "zh-Hans": "长发大波浪", "en": "Long hair large waves" },
    "男士蓬鬆燙髮": { "zh-Hans": "男士蓬松烫发", "en": "Men’s voluminous perm" },

    "AI 髮型參考": { "zh-Hans": "AI 发型参考", "en": "AI Hair Reference" },
    "上傳正面照片，選擇性別、年齡、髮質、臉型、髮長同想做嘅服務，先獲得初步方向同收費參考。最終方案需要 Royce 現場評估。": { "zh-Hans": "上传正面照片，选择性别、年龄、发质、脸型、发长同想做嘅服务，先获得初步方向同收费参考。最终方案需要 Royce 现场评估。", "en": "Upload a front-facing photo and select gender, age, hair texture, face shape, hair length and desired service to receive an initial direction and price reference. The final plan requires an in-person assessment by Royce." },
    "上傳正面照片": { "zh-Hans": "上传正面照片", "en": "Upload a front-facing photo" },
    "性別": { "zh-Hans": "性别", "en": "Gender" },
    "女士": { "zh-Hans": "女士", "en": "Female" },
    "男士": { "zh-Hans": "男士", "en": "Male" },
    "其他": { "zh-Hans": "其他", "en": "Other" },
    "年齡": { "zh-Hans": "年龄", "en": "Age" },
    "18–24 歲": { "zh-Hans": "18–24 岁", "en": "18–24" },
    "25–34 歲": { "zh-Hans": "25–34 岁", "en": "25–34" },
    "35–44 歲": { "zh-Hans": "35–44 岁", "en": "35–44" },
    "45 歲或以上": { "zh-Hans": "45 岁或以上", "en": "45 or above" },
    "髮質": { "zh-Hans": "发质", "en": "Hair texture" },
    "柔軟": { "zh-Hans": "柔软", "en": "Soft" },
    "普通": { "zh-Hans": "普通", "en": "Normal" },
    "粗硬": { "zh-Hans": "粗硬", "en": "Coarse" },
    "自然卷": { "zh-Hans": "自然卷", "en": "Natural curl" },
    "漂染受損": { "zh-Hans": "漂染受损", "en": "Bleach/colour damaged" },
    "臉型": { "zh-Hans": "脸型", "en": "Face shape" },
    "圓臉": { "zh-Hans": "圆脸", "en": "Round" },
    "方臉": { "zh-Hans": "方脸", "en": "Square" },
    "長臉": { "zh-Hans": "长脸", "en": "Long" },
    "鵝蛋臉": { "zh-Hans": "鹅蛋脸", "en": "Oval" },
    "菱形臉": { "zh-Hans": "菱形脸", "en": "Diamond" },
    "目前長度": { "zh-Hans": "目前长度", "en": "Current length" },
    "想做嘅服務": { "zh-Hans": "想做嘅服务", "en": "Desired service" },
    "洗剪造型": { "zh-Hans": "洗剪造型", "en": "Wash, cut & style" },
    "染髮 / Balayage": { "zh-Hans": "染发 / Balayage", "en": "Colour / Balayage" },
    "數碼電髮": { "zh-Hans": "数码电发", "en": "Digital perm" },
    "直療 / 毛躁處理": { "zh-Hans": "直疗 / 毛躁处理", "en": "Straightening / frizz control" },
    "染燙混合療程": { "zh-Hans": "染烫混合疗程", "en": "Combined colour and perm" },
    "開始 AI 評估": { "zh-Hans": "开始 AI 评估", "en": "Start AI Assessment" },
    "請先上傳正面照片。": { "zh-Hans": "请先上传正面照片。", "en": "Please upload a front-facing photo first." },
    "初步參考結果": { "zh-Hans": "初步参考结果", "en": "Initial reference result" },
    "前往預約頁": { "zh-Hans": "前往预约页", "en": "Go to booking page" },
    "備註：此為原型參考，並非真實臉型辨識；最終髮型、收費同療程需以 Royce 一對一評估為準。": { "zh-Hans": "备注：此为原型参考，并非真实脸型辨识；最终发型、收费同疗程需以 Royce 一对一评估为准。", "en": "Note: This is a prototype reference, not real face-shape recognition. The final hairstyle, price and treatment are subject to Royce’s one-to-one assessment." },
    "性別：": { "zh-Hans": "性别：", "en": "Gender: " },
    "年齡：": { "zh-Hans": "年龄：", "en": "Age: " },
    "髮質：": { "zh-Hans": "发质：", "en": "Hair texture: " },
    "臉型：": { "zh-Hans": "脸型：", "en": "Face shape: " },
    "目前長度：": { "zh-Hans": "目前长度：", "en": "Current length: " },
    "服務方向：": { "zh-Hans": "服务方向：", "en": "Service direction: " },
    "初步建議：": { "zh-Hans": "初步建议：", "en": "Initial suggestion: " },
    "收費參考：": { "zh-Hans": "收费参考：", "en": "Price reference: " },
    "【Artful Hair AI 評估】": { "zh-Hans": "【Artful Hair AI 评估】", "en": "[Artful Hair AI Assessment]" },
    "照片會在 WhatsApp 對話中發送。": { "zh-Hans": "照片会在 WhatsApp 对话中发送。", "en": "The photo will be sent in the WhatsApp chat." },
    "我想預約 Royce，謝謝。": { "zh-Hans": "我想预约 Royce，谢谢。", "en": "I would like to book Royce. Thank you." },

    "預約": { "zh-Hans": "预约", "en": "Booking" },
    "選擇服務、日期同時間，系統會整理成 WhatsApp 預約訊息。首次通過 WhatsApp 預約，全單可享 30% 折扣及送一次洗剪服務。": { "zh-Hans": "选择服务、日期同时间，系统会整理成 WhatsApp 预约讯息。首次通过 WhatsApp 预约，全单可享 30% 折扣及送一次洗剪服务。", "en": "Choose a service, date and time, and the system will prepare a WhatsApp booking message. First-time WhatsApp bookings receive 30% off the entire bill plus one complimentary wash-and-cut service." },
    "姓名": { "zh-Hans": "姓名", "en": "Name" },
    "聯絡電話": { "zh-Hans": "联络电话", "en": "Contact phone" },
    "服務": { "zh-Hans": "服务", "en": "Service" },
    "洗剪造型 HK$480": { "zh-Hans": "洗剪造型 HK$480", "en": "Wash, cut & style HK$480" },
    "染髮 S 短髮 HK$600": { "zh-Hans": "染发 S 短发 HK$600", "en": "Colour S short HK$600" },
    "染髮 M 中髮 HK$800": { "zh-Hans": "染发 M 中发 HK$800", "en": "Colour M medium HK$800" },
    "染髮 L 長髮 HK$1,000": { "zh-Hans": "染发 L 长发 HK$1,000", "en": "Colour L long HK$1,000" },
    "染髮 XL 超長髮 HK$1,200": { "zh-Hans": "染发 XL 超长发 HK$1,200", "en": "Colour XL extra long HK$1,200" },
    "電髮 S 短髮 HK$1,200": { "zh-Hans": "电发 S 短发 HK$1,200", "en": "Perm S short HK$1,200" },
    "電髮 M 中髮 HK$1,600": { "zh-Hans": "电发 M 中发 HK$1,600", "en": "Perm M medium HK$1,600" },
    "電髮 L 長髮 HK$2,100": { "zh-Hans": "电发 L 长发 HK$2,100", "en": "Perm L long HK$2,100" },
    "電髮 XL 超長髮 HK$2,500": { "zh-Hans": "电发 XL 超长发 HK$2,500", "en": "Perm XL extra long HK$2,500" },
    "直療／混合療程（到店評估）": { "zh-Hans": "直疗／混合疗程（到店评估）", "en": "Straightening / combined treatment (in-store assessment)" },
    "日期": { "zh-Hans": "日期", "en": "Date" },
    "時間": { "zh-Hans": "时间", "en": "Time" },
    "選擇時間": { "zh-Hans": "选择时间", "en": "Select time" },
    "預約備註": { "zh-Hans": "预约备注", "en": "Booking notes" },
    "第一次預約": { "zh-Hans": "第一次预约", "en": "First booking" },
    "染燙後髮質受損": { "zh-Hans": "染烫后发质受损", "en": "Damaged hair after colour/perm" },
    "髮質毛躁／自然卷": { "zh-Hans": "发质毛躁／自然卷", "en": "Frizzy hair / natural curl" },
    "想修飾面型": { "zh-Hans": "想修饰面型", "en": "Want to flatter face shape" },
    "想先做髮型評估": { "zh-Hans": "想先做发型评估", "en": "Would like a hairstyle assessment first" },
    "透過 WhatsApp 提交預約": { "zh-Hans": "通过 WhatsApp 提交预约", "en": "Submit booking via WhatsApp" },
    "或直接 WhatsApp 聯絡 Royce": { "zh-Hans": "或直接 WhatsApp 联络 Royce", "en": "Or contact Royce directly on WhatsApp" },
    "請填寫姓名。": { "zh-Hans": "请填写姓名。", "en": "Please enter your name." },
    "請填寫聯絡電話。": { "zh-Hans": "请填写联络电话。", "en": "Please enter your contact phone number." },
    "請選擇日期同時間。": { "zh-Hans": "请选择日期同时间。", "en": "Please select a date and time." },
    "【Artful Hair 預約】": { "zh-Hans": "【Artful Hair 预约】", "en": "[Artful Hair Booking]" },
    "首次 WhatsApp 預約：全單 30% 折扣及送一次洗剪服務。": { "zh-Hans": "首次 WhatsApp 预约：全单 30% 折扣及送一次洗剪服务。", "en": "First WhatsApp booking: 30% off the entire bill plus one complimentary wash-and-cut service." },
    "姓名：": { "zh-Hans": "姓名：", "en": "Name: " },
    "聯絡電話：": { "zh-Hans": "联络电话：", "en": "Contact phone: " },
    "服務：": { "zh-Hans": "服务：", "en": "Service: " },
    "日期：": { "zh-Hans": "日期：", "en": "Date: " },
    "時間：": { "zh-Hans": "时间：", "en": "Time: " },
    "備註：": { "zh-Hans": "备注：", "en": "Notes: " },
    "第一次預約": { "zh-Hans": "第一次预约", "en": "First booking" },

    "重點配合面型、頭骨、髮旋同日常吹整習慣，頂部保留飽滿度，髮尾做出柔和層次，洗完頭都容易打理。": { "zh-Hans": "重点配合面型、头骨、发旋同日常吹整习惯，顶部保留饱满度，发尾做出柔和层次，洗完头都容易打理。", "en": "Focuses on face shape, head structure, whorl and daily blow-drying habits, keeping fullness at the top and soft layers at the ends for easy styling after washing." },
    "建議以低飽和奶茶棕、霧感棕或柔和漸變為主；Balayage／Highlights 可增加層次，同時減少新生髮根明顯色差。": { "zh-Hans": "建议以低饱和奶茶棕、雾感棕或柔和渐变为主要；Balayage／Highlights 可增加层次，同时减少新生发根明显色差。", "en": "Recommended low-saturation milk-tea brown, misty brown or soft gradient. Balayage or highlights add dimension while reducing visible regrowth contrast." },
    "建議選擇鬆弛 S 卷或柔和 C 彎，避免生硬細卷；電髮前會按健康髮根、曾染燙髮中同脆弱髮尾分段處理。": { "zh-Hans": "建议选择松弛 S 卷或柔和 C 弯，避免生硬细卷；电发前会按健康发根、曾染烫发中同脆弱发尾分段处理。", "en": "Loose S-waves or soft C-curves are recommended instead of stiff tight curls. Before perming, healthy roots, previously coloured or permed mid-lengths and fragile ends are treated in sections." },
    "直療重點係撫平毛鱗片、保留髮根自然鬆度同髮尾垂墜感，避免死直同僵硬外翹。": { "zh-Hans": "直疗重点系抚平毛鳞片、保留发根自然松度同发尾垂坠感，避免死直同僵硬外翘。", "en": "Straightening focuses on smoothing the cuticle while preserving natural root lift and end fall, avoiding flat, rigid or flipped-out ends." },
    "如頭髮同時有毛躁同需要卷度，可上段做直療控制蓬鬆，下段做微卷或內彎，令過渡期更自然。": { "zh-Hans": "如头发同时有毛躁同需要卷度，可上段做直疗控制蓬松，下段做微卷或内弯，令过渡期更自然。", "en": "If hair is both frizzy and in need of curl, the upper section can be straightened to control puffiness while the lower section receives soft waves or inward curves for a natural transition." },
    "洗剪造型：HK$480（男女統一）": { "zh-Hans": "洗剪造型：HK$480（男女统一）", "en": "Wash, cut & style: HK$480 (same for men and women)" },
    "染髮 S：HK$600": { "zh-Hans": "染发 S：HK$600", "en": "Colour S: HK$600" },
    "染髮 M：HK$800": { "zh-Hans": "染发 M：HK$800", "en": "Colour M: HK$800" },
    "染髮 L：HK$1,000": { "zh-Hans": "染发 L：HK$1,000", "en": "Colour L: HK$1,000" },
    "染髮 XL：HK$1,200": { "zh-Hans": "染发 XL：HK$1,200", "en": "Colour XL: HK$1,200" },
    "電髮 S：HK$1,200": { "zh-Hans": "电发 S：HK$1,200", "en": "Perm S: HK$1,200" },
    "電髮 M：HK$1,600": { "zh-Hans": "电发 M：HK$1,600", "en": "Perm M: HK$1,600" },
    "電髮 L：HK$2,100": { "zh-Hans": "电发 L：HK$2,100", "en": "Perm L: HK$2,100" },
    "電髮 XL：HK$2,500": { "zh-Hans": "电发 XL：HK$2,500", "en": "Perm XL: HK$2,500" },
    "直療／混合療程：需到店評估後報價": { "zh-Hans": "直疗／混合疗程：需到店评估后报价", "en": "Straightening / combined treatment: price after in-store assessment" },
    "染燙混合療程：按髮質、長度及療程組合評估": { "zh-Hans": "染烫混合疗程：按发质、长度及疗程组合评估", "en": "Combined colour and perm: assessed by hair condition, length and treatment combination" },

    "Artful Hair": { "zh-Hans": "Artful Hair", "en": "Artful Hair" },
    "Artful Hair Logo": { "zh-Hans": "Artful Hair Logo", "en": "Artful Hair Logo" },
    "繁": { "zh-Hans": "繁", "en": "繁" },
    "简": { "zh-Hans": "简", "en": "简" },
    "EN": { "zh-Hans": "EN", "en": "EN" },
    "2009 年": { "zh-Hans": "2009 年", "en": "2009" },
    "2013 年": { "zh-Hans": "2013 年", "en": "2013" },
    "近年持續": { "zh-Hans": "近年持续", "en": "Recent years" },
    "染髮長度收費標準": { "zh-Hans": "染发长度收费标准", "en": "Colour length pricing guide" },
    "電髮長度收費標準": { "zh-Hans": "电发长度收费标准", "en": "Perm length pricing guide" },
    "S 短髮": { "zh-Hans": "S 短发", "en": "S Short" },
    "M 中髮": { "zh-Hans": "M 中发", "en": "M Medium" },
    "L 長髮": { "zh-Hans": "L 长发", "en": "L Long" },
    "XL 超長髮": { "zh-Hans": "XL 超长发", "en": "XL Extra long" }
  };

  let current = localStorage.getItem(STORAGE_KEY) || 'zh-Hant';
  if (LANGS.every(function (item) { return item.code !== current; })) {
    current = 'zh-Hant';
  }
  const originalTitle = document.title;
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();

  function t(key) {
    if (current === 'zh-Hant') return key;
    return (DICT[key] && DICT[key][current]) || key;
  }

  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) return;
      let source = originalText.get(node);
      if (!source) {
        source = trimmed;
        originalText.set(node, source);
      }
      const translated = t(source);
      const leading = raw.match(/^\s*/)[0];
      const trailing = raw.match(/\s*$/)[0];
      const nextValue = leading + translated + trailing;
      if (node.nodeValue !== nextValue) {
        node.nodeValue = nextValue;
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return;

    if (node.tagName === 'OPTION' && !node.hasAttribute('data-i18n-original')) {
      node.setAttribute('data-i18n-original', node.textContent.trim());
    }

    let attrOriginals = originalAttrs.get(node);
    if (!attrOriginals) {
      attrOriginals = {};
      originalAttrs.set(node, attrOriginals);
    }

    ['alt', 'title', 'placeholder', 'aria-label'].forEach(function (attr) {
      if (node.hasAttribute(attr)) {
        if (!attrOriginals[attr]) {
          attrOriginals[attr] = node.getAttribute(attr);
        }
        const translated = t(attrOriginals[attr]);
        if (node.getAttribute(attr) !== translated) {
          node.setAttribute(attr, translated);
        }
      }
    });

    Array.prototype.slice.call(node.childNodes).forEach(translateNode);
  }

  function applyLanguage() {
    document.documentElement.lang = current === 'zh-Hans' ? 'zh-Hans' : current;
    document.title = t(originalTitle);

    document.querySelectorAll('.lang-btn').forEach(function (button, index) {
      const active = LANGS[index] && LANGS[index].code === current;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    translateNode(document.body);
    window.dispatchEvent(new CustomEvent('artful:langchange', { detail: { lang: current } }));
  }

  function init() {
    document.querySelectorAll('.lang-btn').forEach(function (button, index) {
      button.addEventListener('click', function () {
        current = LANGS[index].code;
        localStorage.setItem(STORAGE_KEY, current);
        applyLanguage();
      });
    });

    applyLanguage();

    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            translateNode(node);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.ArtfulI18n = {
    t: t,
    get lang() { return current; },
    setLang: function (lang) {
      if (LANGS.some(function (item) { return item.code === lang; })) {
        current = lang;
        localStorage.setItem(STORAGE_KEY, current);
        applyLanguage();
      }
    },
    apply: applyLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
