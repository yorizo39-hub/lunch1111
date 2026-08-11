// --- 나이스(NEIS) 오픈 API 설정 ---
const API_KEY = 'b337fff3f7a344579f45e8a21409f58f';
const BASE_URL_SCHOOL = 'https://open.neis.go.kr/hub/schoolInfo';
const BASE_URL_MEAL = 'https://open.neis.go.kr/hub/mealServiceDietInfo';

// --- 다국어 (i18n) 번역 데이터 ---
const I18N = {
    ko: {
        langName: '한국어',
        allergies: {
            1: '난류', 2: '우유', 3: '메밀', 4: '땅콩', 5: '대두', 6: '밀', 7: '고등어', 8: '게', 9: '새우', 10: '돼지고기',
            11: '복숭아', 12: '토마토', 13: '아황산류', 14: '호두', 15: '닭고기', 16: '쇠고기', 17: '오징어', 18: '조개류(굴, 전복, 홍합 포함)', 19: '잣'
        },
        weekDays: ['일', '월', '화', '수', '목', '금', '토'],
        texts: {
            appTitle: '오늘의 급식 😋',
            schoolMissing: '학교를 등록해 주세요 🏫',
            tabMeal: '급식 식단 🍱',
            tabAllergy: '알레르기 설정 🛡️',
            allergyTitle: '알레르기 식재료 등록 🍓',
            allergySubtitle: '나에게 해당되는 알레르기 유발 식재료를 체크해 주세요.<br>식단에서 해당 식재료가 포함된 요리가 <strong class="highlight-red">딸기빛 빨간색</strong>으로 강조됩니다.',
            btnClearAll: '전체 해제 ❌',
            btnSelectAll: '전체 선택 ✅',
            allergyToast: '알레르기 설정이 성공적으로 저장되었습니다! 💖',
            modalTitle: '학교 검색 🏫',
            searchPlaceholder: '학교 이름을 입력하세요 (예: 서울고)',
            btnSearchSubmit: '검색 🔍',
            searching: '학교를 찾는 중입니다... 🐾',
            searchEmpty: '검색어를 입력해 주세요.<br>정확한 학교명을 입력하면 더 빠르게 찾을 수 있어요!',
            searchNoResult: '검색 결과가 없습니다.<br>학교명을 정확히 확인 후 다시 검색해 주세요.',
            searchError: '학교 정보를 조회하는 도중 오류가 발생했습니다.<br>잠시 후 다시 시도해 주세요.',
            mealLoading: '오늘의 맛있는 급식을 준비 중입니다... 🍳',
            mealStatusMissing: '급식을 조회할 학교가 선택되어 있지 않습니다. 학교를 검색하여 등록해 주세요!',
            btnInitialSearch: '학교 검색하기 🔍',
            mealNoData: '해당 날짜에는 등록된 급식 식단이 없습니다. 😋',
            mealError: '급식 데이터를 가져오는 도중 네트워크 에러가 발생했습니다.',
            originNutrientsBtn: '원산지 & 영양성분 정보 📊',
            originLabel: '[원산지]',
            nutrientLabel: '[영양소]',
            noOrigin: '정보 없음',
            noNutrient: '영양소 정보 없음',
            footer: '© 2026 오늘의 급식. 교육부 나이스 오픈 API 연동',
            containsAllergy: '유발 물질 포함 ⚠️'
        },
        mealTypes: {
            '조식': '아침 냠냠 🌅',
            '중식': '점심 꿀맛 ☀️',
            '석식': '저녁 얌얌 🌙'
        }
    },
    zh: {
        langName: '中文',
        allergies: {
            1: '鸡蛋', 2: '牛奶', 3: '荞麦', 4: '花生', 5: '大豆', 6: '小麦', 7: '鲭鱼', 8: '螃蟹', 9: '虾', 10: '猪肉',
            11: '桃子', 12: '番茄', 13: '亚硫酸类', 14: '核桃', 15: '鸡肉', 16: '牛肉', 17: '鱿鱼', 18: '贝类(含牡蛎,鲍鱼,贻贝)', 19: '松子'
        },
        weekDays: ['日', '一', '二', '三', '四', '五', '六'],
        texts: {
            appTitle: '今日美味食谱 😋',
            schoolMissing: '请注册学校 🏫',
            tabMeal: '学校食谱 🍱',
            tabAllergy: '过敏原设置 🛡️',
            allergyTitle: '注册过敏原食材 🍓',
            allergySubtitle: '请勾选适用于您的过敏原食材。<br>包含该食材的菜品将在食谱中以<strong class="highlight-red">草莓红色</strong>高亮显示。',
            btnClearAll: '全部取消 ❌',
            btnSelectAll: '全选 ✅',
            allergyToast: '过敏原设置已成功保存！💖',
            modalTitle: '搜索学校 🏫',
            searchPlaceholder: '请输入学校名称（例如：首尔高中）',
            btnSearchSubmit: '搜索 🔍',
            searching: '正在搜索学校... 🐾',
            searchEmpty: '请输入搜索词。<br>输入准确的学校名称可以更快找到。',
            searchNoResult: '没有搜索结果。<br>请确认学校名称后重新搜索。',
            searchError: '获取学校信息时出错。<br>请稍后再试。',
            mealLoading: '正在准备今日美味食谱... 🍳',
            mealStatusMissing: '未选择要查询食谱的学校。请搜索并注册学校！',
            btnInitialSearch: '搜索学校 🔍',
            mealNoData: '该日期没有注册的食谱信息。😋',
            mealError: '获取食谱数据时发生网络错误。',
            originNutrientsBtn: '产地与营养成分信息 📊',
            originLabel: '[原产地]',
            nutrientLabel: '[营养成分]',
            noOrigin: '暂无信息',
            noNutrient: '暂无营养成分信息',
            footer: '© 2026 今日食谱。接入教育部 NEIS Open API',
            containsAllergy: '包含致敏物 ⚠️'
        },
        mealTypes: {
            '조식': '美味早餐 🌅',
            '중식': '丰盛午餐 ☀️',
            '석식': '温馨晚餐 🌙'
        }
    },
    vi: {
        langName: 'Tiếng Việt',
        allergies: {
            1: 'Trứng', 2: 'Sữa', 3: 'Kiều mạch', 4: 'Đậu phộng', 5: 'Đậu nành', 6: 'Lúa mì', 7: 'Cá thu', 8: 'Cua', 9: 'Tôm', 10: 'Thịt heo',
            11: 'Quả đào', 12: 'Cà chua', 13: 'Sulfite', 14: 'Quả óc chó', 15: 'Thịt gà', 16: 'Thịt bò', 17: 'Mực', 18: 'Nghêu/Sò', 19: 'Hạt thông'
        },
        weekDays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        texts: {
            appTitle: 'Bữa Ăn Ngon Hôm Nay 😋',
            schoolMissing: 'Vui lòng đăng ký trường 🏫',
            tabMeal: 'Thực Đơn 🍱',
            tabAllergy: 'Cài Đặt Dị Ứng 🛡️',
            allergyTitle: 'Đăng Ký Thành Phần Dị Ứng 🍓',
            allergySubtitle: 'Vui lòng đánh dấu các thành phần gây dị ứng cho bạn.<br>Món ăn chứa thành phần này sẽ được tô <strong class="highlight-red">màu đỏ dâu tây</strong>.',
            btnClearAll: 'Bỏ chọn tất cả ❌',
            btnSelectAll: 'Chọn tất cả ✅',
            allergyToast: 'Cài đặt dị ứng đã được lưu thành công! 💖',
            modalTitle: 'Tìm Kiếm Trường Học 🏫',
            searchPlaceholder: 'Nhập tên trường (VD: Trường Seoul)',
            btnSearchSubmit: 'Tìm kiếm 🔍',
            searching: 'Đang tìm kiếm trường học... 🐾',
            searchEmpty: 'Vui lòng nhập từ khóa tìm kiếm.<br>Tên trường chính xác sẽ tìm kiếm nhanh hơn!',
            searchNoResult: 'Không tìm thấy kết quả.<br>Vui lòng kiểm tra lại tên trường.',
            searchError: 'Đã xảy ra lỗi khi tải thông tin trường.<br>Vui lòng thử lại sau.',
            mealLoading: 'Đang chuẩn bị thực đơn ngon lành hôm nay... 🍳',
            mealStatusMissing: 'Chưa chọn trường học. Vui lòng tìm và đăng ký trường học!',
            btnInitialSearch: 'Tìm kiếm trường học 🔍',
            mealNoData: 'Không có dữ liệu thực đơn cho ngày này. 😋',
            mealError: 'Lỗi kết nối mạng khi tải dữ liệu thực đơn.',
            originNutrientsBtn: 'Thông tin xuất xứ & dinh dưỡng 📊',
            originLabel: '[Xuất xứ]',
            nutrientLabel: '[Dinh dưỡng]',
            noOrigin: 'Không có thông tin',
            noNutrient: 'Không có thông tin dinh dưỡng',
            footer: '© 2026 Bữa Ăn Ngon. Liên kết NEIS Open API',
            containsAllergy: 'Chứa chất gây dị ứng ⚠️'
        },
        mealTypes: {
            '조식': 'Bữa Sáng Ngon 🌅',
            '중식': 'Bữa Trưa Tuyệt Vời ☀️',
            '석식': 'Bữa Tối Ấm Cúng 🌙'
        }
    },
    mn: {
        langName: 'Монгол',
        allergies: {
            1: 'Өндөг', 2: 'Сүү', 3: 'Сагаган', 4: 'Самхар', 5: 'Шар буурцаг', 6: 'Буудай', 7: 'Скумбри', 8: 'Хавч', 9: 'Сам хорхой', 10: 'Гахайн мах',
            11: 'Тоор', 12: 'Улаан лооль', 13: 'Сулфит', 14: 'Хусны самар', 15: 'Тахианы мах', 16: 'Үхрийн мах', 17: 'Далайн наймаалж', 18: 'Моллюск', 19: 'Загсны самар'
        },
        weekDays: ['Ня', 'Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя'],
        texts: {
            modalTitle: 'Сургууль хайх',
            searchPlaceholder: 'Сургуулийн нэрийг оруулна уу (жишээ нь: Сөүл ахлах)',
            btnSearchSubmit: 'Хайх',
            searching: 'Сургуулийг хайж байна...',
            searchEmpty: 'Хайлтын үгээ оруулна уу.<br>Сургуулийн нэрийг тодорхой оруулбал хурдан олно.',
            searchNoResult: 'Хайлтын илэрц оلدсонгүй.<br>Сургуулийн нэрийг шалгаад дахин хайна уу.',
            searchError: 'Сургуулийн мэдээлэл авахад алдаа гарлаа.<br>Түр хүлээгээд дахин оролдоно уу.',
            mealLoading: 'Өнөөдрийн амттай хоолны цэсийг уншиж байна...',
            mealStatusMissing: 'Хоолны цэс үзэх сургууль сонгогдоогүй байна. Сургуулиа хайж бүртгүүлнэ үү.',
            btnInitialSearch: 'Сургууль хайх',
            mealNoData: 'Тухайн өдөр хоолны цэс бүртгэгдээгүй байна.',
            mealError: 'Хоолны мэдээлэл татахад сүлжээний алдаа гарлаа.',
            originNutrientsBtn: 'Гарал үүсэл ба тэжээллэг чанар',
            originLabel: '[Гарал үүсэл]',
            nutrientLabel: '[Тэжээллэг чанар]',
            noOrigin: 'Мэдээлэлгүй',
            noNutrient: 'Тэжээллэг чанарын мэдээлэлгүй',
            footer: '© 2026 Өнөөдрийн хоол. Боловсролын яамны NEIS Open API холболт',
            containsAllergy: 'агуулсан'
        },
        mealTypes: {
            '조식': 'Өглөөний хоол',
            '중식': 'Өдрийн хоол',
            '석식': 'Оройн хоол'
        }
    }
};

// --- 기존 알레르기 맵 폴백용 참조 ---
const ALLERGY_MAP = I18N.ko.allergies;

// --- 앱 상태 관리 ---
const state = {
    currentDate: new Date(),
    selectedSchool: null, // { officeCode, schoolCode, schoolName }
    activeAllergies: new Set(), // 사용자가 체크한 알레르기 번호 (Set)
    currentLang: 'ko' // 기본 언어: 한국어 ('ko', 'zh', 'mn')
};

// --- 로컬스토리지 키 정의 ---
const STORAGE_KEYS = {
    SCHOOL: 'LUNCH_APP_SCHOOL_DATA',
    ALLERGIES: 'LUNCH_APP_ALLERGY_DATA',
    LANG: 'LUNCH_APP_LANG_DATA'
};

// --- 초기화 ---
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initLanguageSelector();
    updateI18nTexts();
    initAllergyCheckboxGrid();
    initEventListeners();
    updateDateDisplay();
    
    // 이전에 선택된 학교가 있다면 급식 정보 로드, 없으면 초기 화면 상태 갱신
    if (state.selectedSchool) {
        loadMealData();
    } else {
        showMealStatus('school-missing');
    }
});

// --- 언어 변경 처리 ---
function changeLanguage(lang) {
    if (!I18N[lang]) return;
    state.currentLang = lang;
    localStorage.setItem(STORAGE_KEYS.LANG, lang);

    // 드롭다운 메뉴 닫기 및 버튼 텍스트 업데이트
    const currentLangText = document.getElementById('current-lang-text');
    if (currentLangText) {
        currentLangText.textContent = I18N[lang].langName;
    }
    
    const selector = document.getElementById('language-selector');
    const menu = document.getElementById('lang-dropdown-menu');
    if (selector && menu) {
        selector.classList.remove('active');
        menu.classList.add('hide');
    }

    // 언어 버튼 active 상태 업데이트
    document.querySelectorAll('.lang-option').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 텍스트 & UI 갱신
    updateI18nTexts();
    initAllergyCheckboxGrid();
    updateSchoolHeaderUI();
    updateDateDisplay();

    if (state.selectedSchool) {
        loadMealData();
    } else {
        showMealStatus('school-missing');
    }
}

// --- i18n UI 텍스트 일괄 업데이트 ---
function updateI18nTexts() {
    const t = I18N[state.currentLang].texts;

    const setTxt = (id, text, isHtml = false) => {
        const el = document.getElementById(id);
        if (el) {
            if (isHtml) el.innerHTML = text;
            else el.textContent = text;
        }
    };

    setTxt('app-title', t.appTitle);
    setTxt('txt-tab-meal', t.tabMeal);
    setTxt('txt-tab-allergy', t.tabAllergy);
    setTxt('txt-allergy-title', t.allergyTitle);
    setTxt('txt-allergy-subtitle', t.allergySubtitle, true);
    setTxt('btn-clear-all', t.btnClearAll);
    setTxt('btn-select-all', t.btnSelectAll);
    setTxt('txt-allergy-toast', t.allergyToast);
    setTxt('txt-modal-title', t.modalTitle);
    setTxt('btn-search-submit', t.btnSearchSubmit);
    setTxt('search-status-text', t.searching);
    setTxt('search-empty-text', t.searchEmpty, true);
    setTxt('txt-footer', t.footer);
    setTxt('initial-search-btn', t.btnInitialSearch);

    const input = document.getElementById('school-search-input');
    if (input) {
        input.placeholder = t.searchPlaceholder;
    }
}

// --- 언어 선택 드롭다운 이벤트 초기화 ---
function initLanguageSelector() {
    const btn = document.getElementById('lang-btn-current');
    const selector = document.getElementById('language-selector');
    const menu = document.getElementById('lang-dropdown-menu');

    if (btn && selector && menu) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = selector.classList.toggle('active');
            if (isExpanded) {
                menu.classList.remove('hide');
            } else {
                menu.classList.add('hide');
            }
        });

        document.addEventListener('click', (e) => {
            if (!selector.contains(e.target)) {
                selector.classList.remove('active');
                menu.classList.add('hide');
            }
        });
    }
}

// --- UI 초기화: 알레르기 그리드 생성 ---
function initAllergyCheckboxGrid() {
    const container = document.getElementById('allergy-checkboxes-container');
    if (!container) return;
    
    container.innerHTML = '';
    const currentAllergies = I18N[state.currentLang].allergies;
    
    Object.entries(currentAllergies).forEach(([id, name]) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'allergy-item';
        
        const isChecked = state.activeAllergies.has(parseInt(id, 10)) ? 'checked' : '';
        
        itemDiv.innerHTML = `
            <input type="checkbox" id="allergy-chk-${id}" class="allergy-checkbox" value="${id}" ${isChecked} onchange="handleAllergyChange(this)">
            <label for="allergy-chk-${id}" class="allergy-label">
                <span class="allergy-num">${id}</span>
                <span class="allergy-name">${name}</span>
            </label>
        `;
        container.appendChild(itemDiv);
    });
}

// --- 로컬스토리지 로드 ---
function loadFromLocalStorage() {
    // 0. 언어 설정 로드
    const cachedLang = localStorage.getItem(STORAGE_KEYS.LANG);
    if (cachedLang && I18N[cachedLang]) {
        state.currentLang = cachedLang;
    }

    const currentLangText = document.getElementById('current-lang-text');
    if (currentLangText) {
        currentLangText.textContent = I18N[state.currentLang].langName;
    }
    
    document.querySelectorAll('.lang-option').forEach(btn => {
        if (btn.getAttribute('data-lang') === state.currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 1. 학교 정보 로드 (없을 경우 서울면목초등학교를 기본값으로 설정)
    const cachedSchool = localStorage.getItem(STORAGE_KEYS.SCHOOL);
    if (cachedSchool) {
        try {
            state.selectedSchool = JSON.parse(cachedSchool);
        } catch (e) {
            console.error('학교 정보 캐시 파싱 에러', e);
            localStorage.removeItem(STORAGE_KEYS.SCHOOL);
        }
    }
    
    // 기본 학교 설정: 없을 경우 서울면목초등학교 (B10, B100001404)
    if (!state.selectedSchool) {
        state.selectedSchool = {
            officeCode: 'B10',
            schoolCode: '7021089',
            schoolName: '서울면목초등학교'
        };
        localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(state.selectedSchool));
    }
    updateSchoolHeaderUI();
    
    // 2. 알레르기 설정 로드
    const cachedAllergies = localStorage.getItem(STORAGE_KEYS.ALLERGIES);
    if (cachedAllergies) {
        try {
            const list = JSON.parse(cachedAllergies);
            state.activeAllergies = new Set(list);
        } catch (e) {
            console.error('알레르기 캐시 파싱 에러', e);
            localStorage.removeItem(STORAGE_KEYS.ALLERGIES);
        }
    }
}

// --- 이벤트 리스너 등록 ---
function initEventListeners() {
    // 1. 날짜 탐색 버튼
    document.getElementById('prev-date-btn').addEventListener('click', () => {
        state.currentDate.setDate(state.currentDate.getDate() - 1);
        onDateChanged();
    });
    
    document.getElementById('next-date-btn').addEventListener('click', () => {
        state.currentDate.setDate(state.currentDate.getDate() + 1);
        onDateChanged();
    });
    
    // 2. 날짜 선택기(Input) 변경 이벤트
    const picker = document.getElementById('meal-date-picker');
    picker.addEventListener('change', (e) => {
        if (e.target.value) {
            state.currentDate = new Date(e.target.value);
            onDateChanged();
        }
    });
    
    // 3. 학교 선택기 및 초기 검색 버튼 클릭 (모달 열기)
    document.getElementById('school-selector-trigger').addEventListener('click', openSchoolModal);
    document.getElementById('initial-search-btn').addEventListener('click', openSchoolModal);
    
    // 4. 모달 닫기 버튼 및 외부 클릭
    document.getElementById('modal-close-btn').addEventListener('click', closeSchoolModal);
    
    const modal = document.getElementById('school-search-modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeSchoolModal();
        }
    });
}

// --- 탭 전환 로직 ---
function switchTab(tabId) {
    const tabs = ['meal', 'allergy'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}-btn`);
        const content = document.getElementById(`tab-${t}`);
        if (t === tabId) {
            btn.classList.add('active');
            content.classList.add('active-content');
        } else {
            btn.classList.remove('active');
            content.classList.remove('active-content');
        }
    });
    
    // 급식 탭으로 돌아왔을 때 최신 알레르기 설정이 반영되도록 데이터 리렌더링
    if (tabId === 'meal' && state.selectedSchool) {
        loadMealData();
    }
}

// --- 날짜 관련 제어 ---
function updateDateDisplay() {
    const yyyy = state.currentDate.getFullYear();
    const mm = String(state.currentDate.getMonth() + 1).padStart(2, '0');
    const dd = String(state.currentDate.getDate()).padStart(2, '0');
    
    // 날짜 선택기 값 업데이트 (Format: YYYY-MM-DD)
    document.getElementById('meal-date-picker').value = `${yyyy}-${mm}-${dd}`;
    
    // 화면에 보여줄 요일 텍스트 구성
    const weekDays = I18N[state.currentLang].weekDays;
    const dayName = weekDays[state.currentDate.getDay()];
    
    let dateStr = `${yyyy}년 ${mm}월 ${dd}일 (${dayName})`;
    if (state.currentLang === 'zh') {
        dateStr = `${yyyy}年 ${mm}月 ${dd}日 (${dayName})`;
    } else if (state.currentLang === 'vi') {
        dateStr = `Ngày ${dd}/${mm}/${yyyy} (${dayName})`;
    } else if (state.currentLang === 'mn') {
        dateStr = `${yyyy}.${mm}.${dd} (${dayName})`;
    }
    
    document.getElementById('date-text-display').textContent = dateStr;
}

// --- 음식별 귀여운 이모지 매칭 헬퍼 ---
function getDishEmoji(dishName) {
    if (!dishName) return '😋';
    if (/밥|죽|라이스|볶음밥|덮밥|카레|비빔밥|오무라이스|식사/.test(dishName)) return '🍚';
    if (/국|탕|찌개|스프|수제비|미역국|된장국|육개장|우거지/.test(dishName)) return '🍲';
    if (/불고기|갈비|제육|스테이크|돈가스|돈까스|카츠|치킨|닭|오리|장조림|너겟|보쌈|수육|삼겹/.test(dishName)) return '🥩';
    if (/생선|구이|조림|어묵|새우|오징어|낙지|게|회|연어|고등어|치킨너겟/.test(dishName)) return '🦐';
    if (/김치|깍두기|겉절이|석박지|동치미/.test(dishName)) return '🥬';
    if (/나물|무침|샐러드|채소|야채|파채/.test(dishName)) return '🥗';
    if (/면|우동|라면|스파게티|파스타|국수|짜장|짬뽕|잡채|소바/.test(dishName)) return '🍝';
    if (/빵|버거|토스트|와플|샌드위치|피자|크루아상/.test(dishName)) return '🍔';
    if (/우유|요거트|요구르트|치즈|음료|쥬스|주스|에이드|푸딩|아이스크림|식혜/.test(dishName)) return '🧃';
    if (/사과|바나나|포도|딸기|귤|오렌지|수박|참외|멜론|토마토|파인애플|과일/.test(dishName)) return '🍓';
    if (/떡|만두|튀김|전|강정|김말이|소세지|소소지|소시지|핫도그/.test(dishName)) return '🌭';
    return '✨';
}

function onDateChanged() {
    updateDateDisplay();
    if (state.selectedSchool) {
        loadMealData();
    }
}

// --- 학교 헤더 UI 갱신 ---
function updateSchoolHeaderUI() {
    const nameEl = document.getElementById('selected-school-name');
    if (state.selectedSchool) {
        nameEl.textContent = state.selectedSchool.schoolName;
        nameEl.classList.remove('school-missing');
    } else {
        nameEl.textContent = I18N[state.currentLang].texts.schoolMissing;
        nameEl.classList.add('school-missing');
    }
}

// --- 알레르기 체크박스 제어 ---
function handleAllergyChange(checkbox) {
    const id = parseInt(checkbox.value, 10);
    if (checkbox.checked) {
        state.activeAllergies.add(id);
    } else {
        state.activeAllergies.delete(id);
    }
    saveAllergiesToLocalStorage();
}

function toggleAllAllergies(checkAll) {
    const checkboxes = document.querySelectorAll('.allergy-checkbox');
    checkboxes.forEach(chk => {
        chk.checked = checkAll;
        const id = parseInt(chk.value, 10);
        if (checkAll) {
            state.activeAllergies.add(id);
        } else {
            state.activeAllergies.delete(id);
        }
    });
    saveAllergiesToLocalStorage();
}

function saveAllergiesToLocalStorage() {
    const list = Array.from(state.activeAllergies);
    localStorage.setItem(STORAGE_KEYS.ALLERGIES, JSON.stringify(list));
    
    // 사용자 친화적 저장 토스트 노출
    const toast = document.getElementById('allergy-save-toast');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// --- 학교 검색 모달 제어 ---
function openSchoolModal() {
    const modal = document.getElementById('school-search-modal');
    modal.classList.remove('hide');
    document.getElementById('school-search-input').focus();
}

function closeSchoolModal() {
    document.getElementById('school-search-modal').classList.add('hide');
}

// --- API 호출 함수 (CORS 에러 대비 오픈 프록시 폴백 적용) ---
async function fetchAPI(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.warn('직접 호출 실패로 인해 CORS 프록시 우회로 재시도합니다.', error);
        // allorigins 프록시 사용
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
        const proxyResponse = await fetch(proxyUrl);
        if (!proxyResponse.ok) {
            throw new Error(`Proxy API 호출 실패: ${proxyResponse.status}`);
        }
        const data = await proxyResponse.json();
        return JSON.parse(data.contents);
    }
}

// --- 학교 검색 실행 ---
async function searchSchool() {
    const input = document.getElementById('school-search-input');
    const query = input.value.trim();
    if (!query) return;
    
    const statusDiv = document.getElementById('search-status');
    const resultsList = document.getElementById('search-results-list');
    const t = I18N[state.currentLang].texts;
    
    statusDiv.classList.remove('hide');
    resultsList.innerHTML = '';
    
    const url = `${BASE_URL_SCHOOL}?KEY=${API_KEY}&Type=json&pIndex=1&pSize=50&SCHUL_NM=${encodeURIComponent(query)}`;
    
    try {
        const data = await fetchAPI(url);
        statusDiv.classList.add('hide');
        
        if (data.schoolInfo && data.schoolInfo[1] && data.schoolInfo[1].row) {
            const list = data.schoolInfo[1].row;
            
            list.forEach(sch => {
                const li = document.createElement('li');
                li.addEventListener('click', () => selectSchool({
                    officeCode: sch.ATPT_OFCDC_SC_CODE,
                    schoolCode: sch.SD_SCHUL_CODE,
                    schoolName: sch.SCHUL_NM
                }));
                
                li.innerHTML = `
                    <div class="result-school-name">${sch.SCHUL_NM}</div>
                    <div class="result-school-info">
                        <span>${sch.LCTN_SC_NM || t.noOrigin}</span>
                        <span>|</span>
                        <span>${sch.SCHUL_KND_SC_NM || t.noOrigin}</span>
                        <span>|</span>
                        <span style="word-break: break-all;">${sch.ORG_RDNMA || t.noOrigin}</span>
                    </div>
                `;
                resultsList.appendChild(li);
            });
        } else {
            resultsList.innerHTML = `
                <li class="empty-state">
                    <span class="material-symbols-rounded">sentiment_dissatisfied</span>
                    <p>${t.searchNoResult}</p>
                </li>
            `;
        }
    } catch (e) {
        console.error('학교 검색 중 에러 발생:', e);
        statusDiv.classList.add('hide');
        resultsList.innerHTML = `
            <li class="empty-state">
                <span class="material-symbols-rounded">error</span>
                <p>${t.searchError}</p>
            </li>
        `;
    }
}

// --- 학교 등록 ---
function selectSchool(schoolInfo) {
    state.selectedSchool = schoolInfo;
    localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(schoolInfo));
    
    updateSchoolHeaderUI();
    closeSchoolModal();
    loadMealData();
}

// --- 상태 표시 UI 변경 ---
function showMealStatus(statusType, customMessage = '') {
    const container = document.getElementById('meal-status-container');
    const spinner = document.getElementById('meal-spinner');
    const icon = document.getElementById('meal-status-icon');
    const msg = document.getElementById('meal-status-message');
    const initBtn = document.getElementById('initial-search-btn');
    const cardsContainer = document.getElementById('meal-cards-container');
    
    cardsContainer.classList.add('hide');
    container.classList.remove('hide');
    
    // 초기화
    spinner.classList.add('hide');
    icon.classList.add('hide');
    initBtn.classList.add('hide');
    
    const t = I18N[state.currentLang].texts;

    if (statusType === 'loading') {
        spinner.classList.remove('hide');
        msg.textContent = t.mealLoading;
    } else if (statusType === 'school-missing') {
        icon.textContent = 'school';
        icon.classList.remove('hide');
        msg.textContent = t.mealStatusMissing;
        initBtn.classList.remove('hide');
    } else if (statusType === 'no-data') {
        icon.textContent = 'no_meals';
        icon.classList.remove('hide');
        msg.textContent = customMessage || t.mealNoData;
    } else if (statusType === 'error') {
        icon.textContent = 'cloud_off';
        icon.classList.remove('hide');
        msg.textContent = customMessage || t.mealError;
    }
}

// --- 급식 데이터 로드 ---
async function loadMealData() {
    if (!state.selectedSchool) {
        showMealStatus('school-missing');
        return;
    }
    
    showMealStatus('loading');
    
    const yyyy = state.currentDate.getFullYear();
    const mm = String(state.currentDate.getMonth() + 1).padStart(2, '0');
    const dd = String(state.currentDate.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}${mm}${dd}`;
    
    const url = `${BASE_URL_MEAL}?KEY=${API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${state.selectedSchool.officeCode}&SD_SCHUL_CODE=${state.selectedSchool.schoolCode}&MLSV_YMD=${dateStr}`;
    
    try {
        const data = await fetchAPI(url);
        
        if (data.mealServiceDietInfo && data.mealServiceDietInfo[1] && data.mealServiceDietInfo[1].row) {
            renderMeals(data.mealServiceDietInfo[1].row);
        } else {
            // 정보 없음 대응
            showMealStatus('no-data');
        }
    } catch (e) {
        console.error('급식 로드 에러:', e);
        showMealStatus('error');
    }
}

// --- 요리명 파싱 및 알레르기 번호 식별 ---
function parseMenuItem(dishName) {
    const trimmed = dishName.trim();
    // 괄호 및 숫자.으로 된 매칭 패턴 추출
    // 예: "(5.6.9.)", "(5.6.9)", "5.6.9.", "5.6.9", "(5.6.9.10)"
    const allergyRegex = /[\s\(\*]*([0-9\.\s]+)[\s\)]*$/;
    const match = trimmed.match(allergyRegex);
    
    let cleanName = trimmed;
    let allergyNums = [];
    
    if (match) {
        const numStr = match[1];
        cleanName = trimmed.replace(match[0], '').trim();
        
        // 마침표로 구분하여 정수 파싱
        allergyNums = numStr.split('.')
            .map(n => parseInt(n.trim(), 10))
            .filter(n => !isNaN(n));
    }
    
    return {
        name: cleanName,
        allergies: allergyNums
    };
}

// --- 영양소 텍스트 포맷 변환 ---
function parseNutrients(nutStr) {
    if (!nutStr) return [];
    // 영양소 데이터 예: "칼슘 : 35.5 (mg)<br/>단백질 : 14.5 (g)..."
    return nutStr.split('<br/>')
        .map(item => item.trim())
        .filter(item => item !== '');
}

// --- 급식 리스트 카드 렌더링 ---
function renderMeals(rows) {
    const container = document.getElementById('meal-status-container');
    const cardsContainer = document.getElementById('meal-cards-container');
    
    container.classList.add('hide');
    cardsContainer.classList.remove('hide');
    cardsContainer.innerHTML = '';
    
    const langData = I18N[state.currentLang];
    const t = langData.texts;
    const currentAllergyMap = langData.allergies;
    
    // 조식, 중식, 석식 데이터 분류
    const mealMap = {
        '조식': null,
        '중식': null,
        '석식': null
    };
    
    rows.forEach(row => {
        const type = row.MMEAL_SC_NM; // '조식', '중식', '석식'
        if (mealMap[type] !== undefined) {
            mealMap[type] = row;
        } else {
            mealMap[type] = row;
        }
    });
    
    // 렌더링 시작
    Object.entries(mealMap).forEach(([type, row]) => {
        if (!row) return; // 해당 식단이 없다면 렌더링하지 않음
        
        const card = document.createElement('div');
        card.className = 'meal-card glass';
        
        // 아이콘 선택
        let typeIcon = 'sunny';
        if (type === '조식') typeIcon = 'wb_twilight';
        else if (type === '중식') typeIcon = 'wb_sunny';
        else if (type === '석식') typeIcon = 'bedtime';
        
        const displayType = langData.mealTypes[type] || type;
        
        // 칼로리
        const calorie = row.CAL_INFO || t.noOrigin;
        
        // 식재료 원산지
        const origin = row.ORPLC_INFO ? row.ORPLC_INFO.replace(/<br\/>/g, ', ') : t.noOrigin;
        
        // 식단 리스트 생성
        const dishItems = row.DDISH_NM.split('<br/>');
        let menuListHtml = '';
        
        dishItems.forEach(dish => {
            if (!dish.trim()) return;
            
            const parsed = parseMenuItem(dish);
            const matchedAllergies = parsed.allergies.filter(num => state.activeAllergies.has(num));
            const isAllergyMatched = matchedAllergies.length > 0;
            const dishEmoji = getDishEmoji(parsed.name);
            
            // 알레르기 명칭 매핑
            const allergyNames = parsed.allergies
                .map(num => currentAllergyMap[num] || num)
                .join(', ');
                
            let itemClass = 'menu-item';
            if (isAllergyMatched) {
                itemClass += ' allergy-matched';
            }
            
            menuListHtml += `
                <li class="${itemClass}">
                    <span class="menu-item-icon">${dishEmoji}</span>
                    <span class="menu-item-name">${parsed.name}</span>
                    ${allergyNames ? `<span class="menu-item-allergies"><span class="allergy-icon">🍓</span> ${allergyNames} ${t.containsAllergy}</span>` : ''}
                </li>
            `;
        });
        
        // 영양 성분 추출
        const nutrients = parseNutrients(row.NTR_INFO);
        const nutrientsHtml = nutrients
            .map(nut => `<span class="nutrient-tag">${nut}</span>`)
            .join('');
            
        const uniqueId = `nutrients-${type}-${row.MLSV_YMD}`;
        
        card.innerHTML = `
            <div class="meal-card-header">
                <div class="meal-type-title">
                    <span class="material-symbols-rounded meal-type-icon">${typeIcon}</span>
                    <span>${displayType}</span>
                </div>
                <div class="meal-calorie-badge">${calorie}</div>
            </div>
            
            <div class="meal-card-body">
                <ul class="menu-list">
                    ${menuListHtml}
                </ul>
            </div>
            
            <div class="meal-card-footer">
                <button class="info-toggle-btn" onclick="toggleNutrientPanel('${uniqueId}', this)">
                    <span>${t.originNutrientsBtn}</span>
                    <span class="material-symbols-rounded">expand_more</span>
                </button>
                <div id="${uniqueId}" class="nutrients-panel">
                    <div style="width: 100%; margin-bottom: 8px; font-size: 0.8rem; word-break: break-all;">
                        <strong>${t.originLabel}</strong> ${origin}
                    </div>
                    <div style="width: 100%; display: flex; flex-wrap: wrap; gap: 6px;">
                        <strong>${t.nutrientLabel}</strong>
                        ${nutrientsHtml || t.noNutrient}
                    </div>
                </div>
            </div>
        `;
        
        cardsContainer.appendChild(card);
    });
    
    // 조식, 중식, 석식 데이터가 전부 없었을 경우
    if (cardsContainer.children.length === 0) {
        showMealStatus('no-data');
    }
}

// --- 원산지 및 영양 정보 패널 토글 ---
function toggleNutrientPanel(panelId, btn) {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    
    const isShown = panel.classList.contains('show');
    if (isShown) {
        panel.classList.remove('show');
        btn.classList.remove('expanded');
    } else {
        panel.classList.add('show');
        btn.classList.add('expanded');
    }
}
