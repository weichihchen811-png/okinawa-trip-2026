// 行程與航班資料
const tripData = {
    targetDate: new Date('2026-06-10T00:00:00').getTime(),
    flights: [
        {
            group: 'Stan組 (長榮 A車)',
            airline: 'EVA Air',
            class: 'eva',
            flightNoGo: 'BR112',
            dateGo: '2026/6/10',
            timeGoOut: '06:45',
            timeGoIn: '09:15',
            flightNoBack: 'BR185',
            dateBack: '2026/6/13',
            timeBackOut: '19:55',
            timeBackIn: '20:30'
        },
        {
            group: 'David組 (星宇 B車)',
            airline: 'STARLUX',
            class: 'starlux',
            flightNoGo: 'JX870',
            dateGo: '2026/6/10',
            timeGoOut: '12:00',
            timeGoIn: '14:40',
            flightNoBack: 'JX871',
            dateBack: '2026/6/13',
            timeBackOut: '15:50',
            timeBackIn: '16:25'
        }
    ],
    accommodations: [
        {
            title: '沖繩喜璃癒志海灘度假海洋Spa飯店',
            enTitle: 'Okinawa Kariyushi Beach Resort Ocean Spa',
            date: '2026/06/10 - 06/13 (3晚)',
            rooms: '全體入住 (6大2小)',
            features: [
                '<strong>熱帶度假大泳池：</strong>充滿南國風情的巨大戶外景觀泳池。',
                '<strong>專屬私人海灘：</strong>接駁車直達專屬沙灘，體驗多種海上活動。',
                '<strong>溫浴設施：</strong>飯店內大浴場（森之湯/海之湯）舒緩一整天疲憊。',
                '<strong>絕美大廳：</strong>琉球玻璃裝飾，晚上有燈光與水舞點綴。'
            ]
        }
    ],
    carRentals: [
        {
            company: 'Universe 租車 (那霸空港店)',
            address: '沖縄県豊見城市伊良波518-1',
            note: '抵達機場後，<strong style="color: #e85d04;">建議直接搭乘計程車前往租車公司，請務必索取「計程車收據」，可向租車公司報帳。</strong><br>請務必攜帶【台灣駕照正本】與【日文譯本】，缺一不可。<br><strong style="color: #d90429;"><i class="fa-solid fa-triangle-exclamation"></i> 提醒：本次未租借 ETC，上高速公路請走「一般」車道抽取票券，並以現金繳費。</strong>',
            mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'
        }
    ],
    itinerary: {
        'day1': [
            { type: 'eva', time: '06:45', title: 'Stan組出發', desc: '搭乘長榮航空 BR112 班機，帶著興奮的心情飛往熱情的沖繩！建議可在機上先填好 Visit Japan Web。', mapQuery: '桃園機場' },
            { type: 'eva', time: '09:15-11:00', title: 'Stan組入境 & 取車', desc: '抵達那霸機場！領完行李後，建議直接搭乘計程車前往 Universe 取車，免去等候接駁車的疲憊 (憑收據可報帳)。', mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67' },
            { type: 'eva', time: '11:30-15:00', title: '南部/中部探險 (A車)', desc: '拿到車啦！第一站為自由探險時間：<br><br>🎡 <b>美國村 (American Village)</b>：充滿美式復古風情的海岸村落。必逛色彩繽紛的異國建築與沿海步道；推薦品嚐 A&W 漢堡或塔可飯。<br>🐟 <b>系滿魚市場</b>：想吃尚青的海鮮來這裡準沒錯！各式生魚片、烤海鮮、焗烤龍蝦任你挑選，價格實惠。', mapQuery: '美國村' },
            { type: 'starlux', time: '12:00', title: 'David組出發', desc: '搭乘星宇航空 JX870 班機，開啟這趟完美的沖繩之旅！', mapQuery: '桃園機場' },
            { type: 'starlux', time: '14:40', title: 'David組抵達那霸機場', desc: '抵達沖繩！通關後直接搭乘計程車至 Universe 租車 (記得拿收據報帳)，順利取車後直奔高速公路準備會合。', mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67' },
            { type: 'shared', time: '16:00-17:00', title: '抵達飯店 Check-in', desc: '兩組終於會合啦！入住位於恩納村的豪華海景飯店 Okinawa Kariyushi Beach Resort Ocean Spa，放下行李稍作休息。', mapQuery: 'Okinawa Kariyushi Beach Resort Ocean Spa' },
            { type: 'shared', time: '18:00', title: '恩納村附近晚餐', desc: '全體會合的第一頓晚餐！推薦可以吃溫暖的沖繩麵，或是直接前往附近的恩納 Sunset Mall 尋找各式道地美食，享受悠閒夜晚。', mapQuery: '恩納村' }
        ],
        'day2': [
            { type: 'shared', time: '09:00-12:00', title: '飯店玩水時間 🏖️', desc: '盡情享受飯店的頂級設施！<br>🏊 <b>多樣化泳池</b>：大型戶外陽光泳池與室內溫水 Spa，讓小朋友盡情放電玩水。<br>🌴 <b>私人沙灘區</b>：大人可以在池畔或沙灘區的躺椅上慵懶曬太陽，感受濃濃的南國度假風情。' },
            { type: 'shared', time: '12:30-14:00', title: '恩納村午餐', desc: '玩水後肚子餓了！強力推薦前往知名的「中城拉麵」品嚐特色海菜沖繩麵，或是找間無敵海景餐廳邊看海邊吃飯。', mapQuery: 'Nakamura Soba' },
            { type: 'shared', time: '14:30-16:30', title: '琉球村 / 萬座毛', desc: '充滿沖繩在地風情的午後時光：<br><br>🏯 <b>琉球村</b>：完美保存了傳統的紅瓦屋頂聚落。可以在這裡體驗穿著琉球傳統服飾、繪製風獅爺，還能欣賞太鼓舞表演。<br>🌊 <b>萬座毛</b>：沖繩西海岸最著名的自然奇景！這座形似「大象鼻子」的隆起珊瑚礁斷崖，搭配底下的漸層湛藍海水，絕對是來沖繩必拍的經典打卡點。', mapQuery: '萬座毛' },
            { type: 'shared', time: '17:30', title: '🥩 晚餐 - 琉球の牛 (恩納別館)', desc: '今晚的重頭戲是沖繩最頂級的「和牛燒肉」！精選頂級黑毛和牛，豐富的油花在烤網上滋滋作響，入口即化的極致美味絕對讓人難忘。<br><br>預約人：CHEN, WEI-CHIH (成人 6名, 兒童 2名)<div class="code-box"><div><span style="font-size:0.8rem; color:var(--text-light); display:block; margin-bottom:2px;">確認號碼</span><span class="code-text">CPM2X2</span></div><button id="copy-btn-itinerary" class="btn-action" onclick="copyToClipboard(\'CPM2X2\', \'copy-btn-itinerary\')"><i class="fa-regular fa-copy"></i> 複製</button></div><div class="res-important" style="margin-top:10px;"><i class="fa-solid fa-triangle-exclamation"></i> <span>⚠️ 注意！此為「恩納別館」，導航時請特別確認，不要走到主館。</span></div>', mapQuery: '琉球の牛 恩納別館' }
        ],
        'day3': [
            { type: 'shared', time: '09:30-10:30', title: '開車北上', desc: '吃完豐盛早餐後驅車前往沖繩北部。沿途將行駛在絕美的 58 號海岸公路上，一邊聽音樂一邊欣賞閃閃發光的海景，車程大約 1 小時。' },
            { type: 'shared', time: '10:30-13:30', title: '沖繩美麗海水族館 🐬', desc: '沖繩必訪的重量級國際景點！<br><br>🐋 <b>黑潮之海</b>：名列世界前茅的巨大水槽，近距離觀賞超過 8 公尺的震撼鯨鯊與成群鬼蝠魟悠遊。<br>🐬 <b>海豚劇場 (Okichan)</b>：以無敵海景為背景的免費戶外表演，看聰明的海豚展現絕佳默契。<br>🐢 <b>海龜館與海牛館</b>：走到戶外區還能看到超療癒的海龜與圓滾滾的海牛，非常適合親子同樂！', mapQuery: '沖繩美麗海水族館' },
            { type: 'shared', time: '13:30-15:00', title: '周邊午餐', desc: '逛完水族館後，推薦前往附近古色古香的「岸本食堂 (本部町)」品嚐傳承百年的手工沖繩麵與炊飯，或是找一間位在海邊的秘境景觀咖啡廳享受悠閒午後。', mapQuery: '岸本食堂' },
            { type: 'shared', time: '15:30-17:30', title: '古宇利島 🏝️', desc: '開車駛過全長約 2 公里、猶如直通天際的「古宇利大橋」，登上海水清澈透明的「神之島」。<br><br>🐚 <b>古宇利海洋塔</b>：可搭乘無人自動車上塔，360 度俯瞰無死角的絕美漸層「琉球藍」海景。<br>🏖️ <b>古宇利沙灘</b>：在橋下的白沙灘踏浪、玩沙，感受夏日氣息。', mapQuery: '古宇利島' },
            { type: 'shared', time: '18:30', title: '🍲 晚餐 - 阿古豬涮涮鍋', desc: '來到沖繩一定要吃名物「阿古豬 (Agu豬)」！這種當地特有的夢幻黑豬肉，肉質極度鮮甜甘美且完全沒有腥味，油花豐富卻不膩口。強烈建議搭配清爽的高湯涮涮鍋，最能吃出食材頂級的原味！', mapQuery: '名護市' }
        ],
        'day4': [
            { type: 'shared', time: '10:00-11:00', title: '飯店退房 & 南下', desc: '依依不捨地辦理退房手續，整理好豐富的回憶與戰利品，驅車朝南部那霸機場的方向前進 (車程約1小時)。' },
            { type: 'shared', time: '11:00-12:50', title: '瀨長島 / iias 購物中心', desc: '把握最後的觀光與採買時光：<br><br>🏝️ <b>瀨長島 (Umikaji Terrace)</b>：擁有「沖繩小希臘」美稱的純白階梯式建築群，隨手拍都像網美照！推薦找間海景咖啡廳吃知名的「幸福鬆餅」，還能近距離觀看飛機起降。<br>🛍️ <b>iias 沖繩豐崎</b>：沖繩南部超大型購物中心，品牌齊全且設有大型水族館 DMM Kariyushi，適合進行最後的免稅大採購！', mapQuery: '瀨長島 Umikaji Terrace' },
            { type: 'starlux', time: '12:50', title: 'David組還車 & 前往機場 ✈️', desc: 'B組準備踏上歸途。抵達 Universe 還車 (班機前3小時)，隨後搭乘接駁車前往那霸機場，搭乘星宇航空 JX871 平安返台。', mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67' },
            { type: 'eva', time: '12:50-16:55', title: 'Stan組最後血拚 🛍️', desc: '距離班機還有一段時間，A組可轉戰機場旁邊的「Ashibinaa Outlet」！這是沖繩最大的暢貨中心，涵蓋眾多國際精品、運動品牌與日系服飾，是把行李箱徹底塞滿的最後機會！', mapQuery: 'Ashibinaa Outlet' },
            { type: 'eva', time: '16:55', title: 'Stan組還車 & 前往機場 ✈️', desc: 'A組也準備回家囉！抵達 Universe 還車 (班機前3小時)，隨後搭乘接駁車前往那霸機場，搭乘長榮航空 BR185 帶著滿滿回憶返回台灣。', mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67' }
        ]
    }
};

// 工具：為元素加上交錯進場動畫
function applyStaggeredAnimations(containerSelector) {
    const elements = document.querySelectorAll(`${containerSelector} .card, ${containerSelector} .timeline-item, ${containerSelector} .section-title`);
    elements.forEach((el, index) => {
        el.classList.remove('animate-up');
        // Force reflow
        void el.offsetWidth;
        el.classList.add('animate-up');
        el.style.animationDelay = `${index * 0.08}s`;
    });
}

// 複製到剪貼簿功能
window.copyToClipboard = function(text, btnId) {
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById(btnId);
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> 已複製';
        btn.style.color = '#2a9d8f';
        btn.style.borderColor = '#2a9d8f';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
    });
}

// 倒數計時器邏輯
function updateCountdown() {
    const now = new Date().getTime();
    const distance = tripData.targetDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = "沖繩之旅已經開始啦！🌴";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    document.getElementById('countdown').innerHTML = `距離出發還有 <strong class="number-font" style="font-size:1.2rem; margin:0 4px;">${days}</strong> 天 <strong class="number-font" style="font-size:1.2rem; margin:0 4px;">${hours}</strong> 小時`;
}

// 渲染航班卡片
function renderFlights() {
    const container = document.getElementById('flights-container');
    let html = '';
    
    tripData.flights.forEach(flight => {
        html += `
        <div class="bento-card animate-up">
            <h3 style="margin-bottom:20px;"><i class="fa-solid fa-plane"></i> 航班資訊 - ${flight.airline}</h3>
            <div class="flight-header">
                <span class="flight-badge ${flight.class}">${flight.group}</span>
            </div>
            <div class="flight-block">
                <span style="font-size:0.8rem; color:var(--text-light); font-weight:700;">🛫 去程 DEPARTURE - <span class="number-font">${flight.dateGo}</span></span>
                <div class="flight-route mt-1">
                    <div class="airport"><h2 class="number-font">TPE</h2><p class="number-font">${flight.timeGoOut}</p></div>
                    <div class="flight-path"><div class="duration"></div><div class="line"></div><i class="fa-solid fa-plane"></i></div>
                    <div class="airport"><h2 class="number-font">OKA</h2><p class="number-font">${flight.timeGoIn}</p></div>
                </div>
                <div class="flight-details-grid">
                    <div class="detail-item"><span>航班號碼</span><strong class="number-font">${flight.flightNoGo}</strong></div>
                </div>
            </div>
            <hr style="border:0; border-top:1px dashed #e5e5ea; margin:20px 0;">
            <div class="flight-block">
                <span style="font-size:0.8rem; color:var(--text-light); font-weight:700;">🛬 回程 RETURN - <span class="number-font">${flight.dateBack}</span></span>
                <div class="flight-route mt-1">
                    <div class="airport"><h2 class="number-font">OKA</h2><p class="number-font">${flight.timeBackOut}</p></div>
                    <div class="flight-path"><div class="duration"></div><div class="line"></div><i class="fa-solid fa-plane" style="transform:translate(-50%, -50%) scaleX(-1);"></i></div>
                    <div class="airport"><h2 class="number-font">TPE</h2><p class="number-font">${flight.timeBackIn}</p></div>
                </div>
                <div class="flight-details-grid">
                    <div class="detail-item"><span>航班號碼</span><strong class="number-font">${flight.flightNoBack}</strong></div>
                </div>
            </div>
        </div>
        `;
    });
    container.innerHTML = html;
}

// 渲染租車資訊
function renderCarRentals() {
    const container = document.getElementById('car-rental-container');
    if (!container) return;
    let html = '';
    
    tripData.carRentals.forEach((rental) => {
        const href = rental.mapLink ? rental.mapLink : `https://maps.google.com/?q=${encodeURIComponent(rental.mapQuery)}`;
        html += `
        <div class="bento-card animate-up">
            <div class="bento-tag tag-rental"><i class="fa-solid fa-car"></i> 租車資訊</div>
            <h3 class="bento-title">${rental.company}</h3>
            <p class="bento-desc"><i class="fa-solid fa-location-dot"></i> ${rental.address}</p>
            <div style="background:var(--bg-color); padding:16px; border-radius:16px; margin-bottom:16px;">
                <p style="font-size:0.95rem; color:var(--text-color); line-height: 1.6;">${rental.note}</p>
            </div>
            <button class="btn-action" onclick="window.open('${href}')"><i class="fa-solid fa-location-dot"></i> 開啟地圖導航</button>
        </div>
        `;
    });
    container.innerHTML = html;
}

// 渲染住宿卡片
function renderAccommodations() {
    const container = document.getElementById('accommodations-container');
    if (!container) return;
    let html = '';
    
    tripData.accommodations.forEach((hotel, idx) => {
        let featuresHtml = '';
        if (hotel.features) {
            featuresHtml = `
            <div style="margin-top:16px;">
                <ul style="margin-left: 20px; color: var(--text-color); font-size:0.9rem; line-height:1.6;">
                    ${hotel.features.map(f => `<li style="margin-bottom:6px;">${f}</li>`).join('')}
                </ul>
            </div>`;
        }

        html += `
        <div class="bento-card animate-up">
            <div class="bento-tag tag-hotel"><i class="fa-solid fa-bed"></i> 飯店住宿</div>
            <h3 class="bento-title">${hotel.title}</h3>
            <p class="bento-desc number-font" style="margin-bottom:12px;">${hotel.enTitle}</p>
            
            <div class="flight-details-grid" style="margin-bottom:16px;">
                <div class="detail-item">
                    <span>入住日期</span>
                    <strong class="number-font">${hotel.date}</strong>
                </div>
                <div class="detail-item">
                    <span>房客資訊</span>
                    <strong class="number-font">${hotel.rooms}</strong>
                </div>
            </div>
            
            <button class="btn-action mb-1" onclick="window.open('https://maps.google.com/?q=${hotel.title}')"><i class="fa-solid fa-location-dot"></i> 導航至飯店</button>
            ${featuresHtml}
        </div>
        `;
    });
    container.innerHTML = html;
}

// 渲染行程表
function renderItinerary(dayKey, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const dayData = tripData.itinerary[dayKey];
    
    if (!dayData || dayData.length === 0) {
        container.innerHTML = '<div class="bento-card animate-up" style="text-align:center; padding:40px 20px;"><i class="fa-regular fa-calendar-xmark" style="font-size:3rem; color:#dee2e6; margin-bottom:15px;"></i><p style="color:#888;">尚未安排行程</p></div>';
        return;
    }
    
    let html = '<div class="timeline">';
    
    dayData.forEach((item, index) => {
        let tag = '';
        if (item.type === 'eva') tag = 'Stan組專屬';
        if (item.type === 'starlux') tag = 'David組專屬';
        if (item.type === 'shared') tag = '全體集合';

        let mapBtnHtml = '';
        if (item.mapLink) {
            mapBtnHtml = `<a href="${item.mapLink}" target="_blank" class="timeline-map-btn"><i class="fa-solid fa-location-dot"></i> 地圖導航</a>`;
        } else if (item.mapQuery) {
            mapBtnHtml = `<a href="https://maps.google.com/?q=${encodeURIComponent(item.mapQuery)}" target="_blank" class="timeline-map-btn"><i class="fa-solid fa-location-dot"></i> 地圖導航</a>`;
        }
        
        html += `
        <div class="timeline-item animate-up" style="animation-delay: ${index * 0.1}s">
            <div class="timeline-dot ${item.type}"></div>
            <div class="timeline-content">
                <div class="timeline-time ${item.type}">${item.time}</div>
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-desc">${item.desc}</div>
                ${mapBtnHtml}
            </div>
        </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// 事件監聽與初始化
document.addEventListener('DOMContentLoaded', () => {
    // 頁籤切換
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const targetId = btn.dataset.tab;
            const targetPane = document.getElementById(targetId);
            targetPane.classList.add('active');
            
            window.scrollTo({top: 0, behavior: 'smooth'});
            applyStaggeredAnimations('#' + targetId);
        });
    });

    // 初始化渲染
    setInterval(updateCountdown, 1000);
    updateCountdown();
    renderFlights();
    renderCarRentals();
    renderAccommodations();
    renderItinerary('day1', 'itinerary-day1'); 
    renderItinerary('day2', 'itinerary-day2'); 
    renderItinerary('day3', 'itinerary-day3'); 
    renderItinerary('day4', 'itinerary-day4'); 
    
    // 初始進入Overview動畫
    applyStaggeredAnimations('#overview');
});
