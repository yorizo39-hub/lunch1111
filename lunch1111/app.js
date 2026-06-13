// --- 나이스(NEIS) 오픈 API 설정 ---
const API_KEY = 'b337fff3f7a344579f45e8a21409f58f';
const BASE_URL_SCHOOL = 'https://open.neis.go.kr/hub/schoolInfo';
const BASE_URL_MEAL = 'https://open.neis.go.kr/hub/mealServiceDietInfo';

// --- 나이스 표준 알레르기 유발 식재료 정보 ---
const ALLERGY_MAP = {
    1: '난류', 
    2: '우유', 
    3: '메밀', 
    4: '땅콩', 
    5: '대두',
    6: '밀', 
    7: '고등어', 
    8: '게', 
    9: '새우', 
    10: '돼지고기',
    11: '복숭아', 
    12: '토마토', 
    13: '아황산류', 
    14: '호두', 
    15: '닭고기',
    16: '쇠고기', 
    17: '오징어', 
    18: '조개류(굴, 전복, 홍합 포함)', 
    19: '잣'
};

// --- 앱 상태 관리 ---
const state = {
    currentDate: new Date(),
    selectedSchool: null, // { officeCode, schoolCode, schoolName }
    activeAllergies: new Set() // 사용자가 체크한 알레르기 번호 (Set)
};

// --- 로컬스토리지 키 정의 ---
const STORAGE_KEYS = {
    SCHOOL: 'LUNCH_APP_SCHOOL_DATA',
    ALLERGIES: 'LUNCH_APP_ALLERGY_DATA'
};

// --- 초기화 ---
document.addEventListener('DOMContentLoaded', () => {
    initAllergyCheckboxGrid();
    loadFromLocalStorage();
    initEventListeners();
    updateDateDisplay();
    
    // 이전에 선택된 학교가 있다면 급식 정보 로드, 없으면 초기 화면 상태 갱신
    if (state.selectedSchool) {
        loadMealData();
    } else {
        showMealStatus('school-missing');
    }
});

// --- UI 초기화: 알레르기 그리드 생성 ---
function initAllergyCheckboxGrid() {
    const container = document.getElementById('allergy-checkboxes-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    Object.entries(ALLERGY_MAP).forEach(([id, name]) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'allergy-item';
        
        itemDiv.innerHTML = `
            <input type="checkbox" id="allergy-chk-${id}" class="allergy-checkbox" value="${id}" onchange="handleAllergyChange(this)">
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
            
            // 체크박스 상태 동기화
            list.forEach(id => {
                const chk = document.getElementById(`allergy-chk-${id}`);
                if (chk) chk.checked = true;
            });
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
    const weekDays = ['일', '월', '화', '수', '목', '금', '토'];
    const dayName = weekDays[state.currentDate.getDay()];
    
    document.getElementById('date-text-display').textContent = `${yyyy}년 ${mm}월 ${dd}일 (${dayName})`;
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
        nameEl.textContent = '학교를 등록해 주세요';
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
                        <span>${sch.LCTN_SC_NM || '지역 정보 없음'}</span>
                        <span>|</span>
                        <span>${sch.SCHUL_KND_SC_NM || '구분 없음'}</span>
                        <span>|</span>
                        <span style="word-break: break-all;">${sch.ORG_RDNMA || '주소 정보 없음'}</span>
                    </div>
                `;
                resultsList.appendChild(li);
            });
        } else {
            resultsList.innerHTML = `
                <li class="empty-state">
                    <span class="material-symbols-rounded">sentiment_dissatisfied</span>
                    <p>검색 결과가 없습니다.<br>학교명을 정확히 확인 후 다시 검색해 주세요.</p>
                </li>
            `;
        }
    } catch (e) {
        console.error('학교 검색 중 에러 발생:', e);
        statusDiv.classList.add('hide');
        resultsList.innerHTML = `
            <li class="empty-state">
                <span class="material-symbols-rounded">error</span>
                <p>학교 정보를 조회하는 도중 오류가 발생했습니다.<br>잠시 후 다시 시도해 주세요.</p>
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
    
    if (statusType === 'loading') {
        spinner.classList.remove('hide');
        msg.textContent = '오늘의 맛있는 급식을 불러오고 있습니다...';
    } else if (statusType === 'school-missing') {
        icon.textContent = 'school';
        icon.classList.remove('hide');
        msg.textContent = '급식을 조회할 학교가 선택되어 있지 않습니다. 학교를 검색하여 등록해 주세요.';
        initBtn.classList.remove('hide');
    } else if (statusType === 'no-data') {
        icon.textContent = 'no_meals';
        icon.classList.remove('hide');
        msg.textContent = customMessage || '해당 날짜에는 급식 식단 정보가 등록되어 있지 않습니다.';
    } else if (statusType === 'error') {
        icon.textContent = 'cloud_off';
        icon.classList.remove('hide');
        msg.textContent = customMessage || '급식 데이터를 가져오는 도중 네트워크 에러가 발생했습니다.';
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
    
    // 조식, 중식, 석식 데이터 분류
    // MMEAL_SC_NM 기준 정렬을 통해 아침-점심-저녁 순서가 자연스럽게 되도록 유도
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
            // 기타 다른 유형이 들어오면 추가적으로 추가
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
        
        // 칼로리
        const calorie = row.CAL_INFO || '정보 없음';
        
        // 식재료 원산지
        const origin = row.ORPLC_INFO ? row.ORPLC_INFO.replace(/<br\/>/g, ', ') : '정보 없음';
        
        // 식단 리스트 생성
        // DDISH_NM 예: "돈육찌개5.6.10.<br/>발아현미밥<br/>..."
        const dishItems = row.DDISH_NM.split('<br/>');
        let menuListHtml = '';
        
        dishItems.forEach(dish => {
            if (!dish.trim()) return;
            
            const parsed = parseMenuItem(dish);
            const matchedAllergies = parsed.allergies.filter(num => state.activeAllergies.has(num));
            const isAllergyMatched = matchedAllergies.length > 0;
            
            // 알레르기 명칭 매핑
            const allergyNames = parsed.allergies
                .map(num => ALLERGY_MAP[num] || num)
                .join(', ');
                
            let itemClass = 'menu-item';
            if (isAllergyMatched) {
                itemClass += ' allergy-matched';
            }
            
            menuListHtml += `
                <li class="${itemClass}">
                    <span class="menu-item-name">${parsed.name}</span>
                    ${allergyNames ? `<span class="menu-item-allergies">${allergyNames} 유발 물질 포함</span>` : ''}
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
                    <span>${type}</span>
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
                    <span>원산지 & 영양성분 정보</span>
                    <span class="material-symbols-rounded">expand_more</span>
                </button>
                <div id="${uniqueId}" class="nutrients-panel">
                    <div style="width: 100%; margin-bottom: 8px; font-size: 0.8rem; word-break: break-all;">
                        <strong>[원산지]</strong> ${origin}
                    </div>
                    <div style="width: 100%; display: flex; flex-wrap: wrap; gap: 6px;">
                        <strong>[영양소]</strong>
                        ${nutrientsHtml || '영양소 정보 없음'}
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
