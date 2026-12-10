// 파일이 실행되는지 확인하는 임시 로그입니다.
console.log("JavaScript가 연결되었습니다.");

// 1. 변하지 않는 값은 const로 저장합니다.
const panelTitle = "알림 설정";
const dailyGoal = 5;

// 2. 저장 전후로 바뀌는 상태는 let으로 저장합니다.
let isSaved = false;

// 자료형을 예상하고 typeof로 확인합니다.
console.log(typeof panelTitle); // "string"
console.log(typeof dailyGoal);  // "number"
console.log(typeof isSaved);    // "boolean"

// 3. JavaScript가 바꿀 요소를 id로 찾습니다.
const saveMessage = document.querySelector("#saveMessage");
const saveButton = document.querySelector("#saveButton");

// 4. 상태에 맞는 문구를 반환합니다.
function makeSaveMessage(saved) {
  if (saved === true) {
    return `하루 ${dailyGoal}개 학습 알림이 저장되었습니다.`;
  }
  return `매일 ${dailyGoal}개 단어 학습 알림을 저장해 주세요.`;
}

// 5. 클릭 순간 실행할 동작입니다.
function saveSettings() {
  isSaved = true;
  saveMessage.textContent = makeSaveMessage(isSaved);
  saveMessage.classList.add("is-saved");
  saveButton.textContent = "저장됨";
  saveButton.disabled = true;
}

// 6. click 이벤트와 함수를 연결합니다.
saveButton.addEventListener("click", saveSettings);

// ----- 6주차: 상호작용 연습 -----

const themeButton = document.querySelector("#themeButton");
const userNameInput = document.querySelector("#userName");
const userNameCount = document.querySelector("#userNameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

function handleThemeClick() {
  const isDark = document.body.classList.toggle("dark");

  themeButton.textContent = isDark
    ? "밝은 테마로 바꾸기"
    : "어두운 테마로 바꾸기";
}

function handleUserNameInput() {
  const currentLength = userNameInput.value.length;
  userNameCount.textContent = currentLength + " / 10";
}

function handleAgreeChange() {
  const agreed = agreeCheck.checked;

  startButton.disabled = !agreed;
  agreeMessage.textContent = agreed
    ? "확인이 완료되었습니다. 단어 학습을 시작할 수 있습니다."
    : "안내를 확인하면 학습을 시작할 수 있습니다.";

  agreeMessage.classList.toggle("is-ready", agreed);
}

themeButton.addEventListener("click", handleThemeClick);
userNameInput.addEventListener("input", handleUserNameInput);
agreeCheck.addEventListener("change", handleAgreeChange);

// ----- 6주차: 주요 기능 탭 -----

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

function resetTabsAndPanels() {
  tabs.forEach(function (tab) {
    tab.classList.remove("is-active");
    tab.setAttribute("aria-selected", "false");
  });

  panels.forEach(function (panel) {
    panel.classList.remove("is-active");
    panel.hidden = true;
  });
}

function activateTab(clickedTab) {
  const targetSelector = clickedTab.dataset.target;
  const targetPanel = document.querySelector(targetSelector);

  clickedTab.classList.add("is-active");
  clickedTab.setAttribute("aria-selected", "true");

  targetPanel.classList.add("is-active");
  targetPanel.hidden = false;
}

function handleTabClick(event) {
  resetTabsAndPanels();
  activateTab(event.currentTarget);
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", handleTabClick);
});

// ----- 7주차: 단어 학습 시작 흐름 -----

const studyFlow = document.querySelector("#studyFlow");
const studySteps = document.querySelectorAll(".study-step");
const studyProgress = document.querySelector("#studyProgress");
const studyForm = document.querySelector("#studyForm");
const studyName = document.querySelector("#studyName");
const studyNameField = document.querySelector("#studyNameField");
const studyNameHelp = document.querySelector("#studyNameHelp");
const studyNameCount = document.querySelector("#studyNameCount");
const studyDate = document.querySelector("#studyDate");
const studyCount = document.querySelector("#studyCount");
const studyError = document.querySelector("#studyError");
const reviewHelp = document.querySelector("#reviewHelp");
const studySummary = document.querySelector("#studySummary");
const studySubmitStatus = document.querySelector("#studySubmitStatus");
const studyComplete = document.querySelector("#studyComplete");
const stepNames = ["단어장 정보", "하루 학습량", "내용 확인"];

let currentStep = 1;

// 단계가 바뀌면 그 단계의 제목으로 초점을 옮겨, 화면 낭독기도 위치를 알 수 있게 합니다.
function showStudyStep(step) {
  currentStep = step;

  studySteps.forEach(function (item) {
    item.hidden = Number(item.dataset.step) !== step;
  });

  studyProgress.textContent = step <= 3
    ? `${step} / 3 · ${stepNames[step - 1]}`
    : "학습 시작 완료";

  const heading = document.querySelector(`.study-step[data-step="${step}"] h3`);
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }

  // 13주차: 1~3단계로 이동할 때마다 현재 위치를 임시 보관합니다. 완료(4단계)는 제외합니다.
  if (step <= 3) saveDraft();
}

// ----- 9주차: 단어장 이름 입력 경험 -----
// 입력 전에는 조건을 안내하고, 입력 중에는 글자 수와 조건 충족 여부를 바로 보여 줍니다.
function updateStudyNameExperience() {
  const length = studyName.value.length;
  const enough = studyName.value.trim().length >= 2;
  const invalid = studyName.getAttribute("aria-invalid") === "true";

  studyNameCount.textContent = `${length} / 20자`;
  studyNameField.classList.toggle("is-valid", enough && !invalid);

  if (!invalid) {
    studyNameHelp.textContent = enough
      ? "입력 조건을 충족했습니다."
      : "다른 단어장과 구분되도록 2자 이상 입력해 주세요.";
  }
}

function showStudyNameError(message) {
  studyName.setAttribute("aria-invalid", "true");
  studyError.textContent = message;
  studyNameField.classList.remove("is-valid");
  studyNameField.classList.add("has-error");
  studyName.classList.add("has-error");
  return false;
}

function clearStudyNameError() {
  studyName.removeAttribute("aria-invalid");
  studyNameField.classList.remove("has-error");
  studyName.classList.remove("has-error");
  updateStudyNameExperience();
}

function validateStudyName() {
  const name = studyName.value.trim();

  if (!name) {
    return showStudyNameError("단어장 이름을 입력해 주세요.");
  }

  if (name.length < 2) {
    return showStudyNameError("단어장 이름을 2자 이상 입력해 주세요.");
  }

  clearStudyNameError();
  return true;
}

// 오류가 확인된 뒤부터는 고칠 때마다 바로 다시 검사합니다.
studyName.addEventListener("input", function () {
  updateStudyNameExperience();

  if (studyName.getAttribute("aria-invalid") === "true") {
    validateStudyName();
  }
});

function clearStudyError() {
  clearStudyNameError();
  studyDate.classList.remove("has-error");
  studyError.textContent = "";
}

// 기존 동의 조건은 그대로 두고, 시작 버튼에서 새 흐름으로 들어갑니다.
startButton.addEventListener("click", function () {
  studyFlow.hidden = false;
  showStudyStep(1);
  studyName.focus();
});

// 필수값이 비어 있으면 같은 단계에 머물며 고칠 방법을 알려 줍니다.
document.querySelector("#studyNext1").addEventListener("click", function () {
  if (!validateStudyName()) {
    studyName.focus();
    return;
  }

  if (!studyDate.value) {
    studyError.textContent = "학습 시작일을 선택해 주세요.";
    studyDate.classList.add("has-error");
    studyDate.focus();
    return;
  }

  studyError.textContent = "";
  studyDate.classList.remove("has-error");
  showStudyStep(2);
});

studyCount.addEventListener("change", function () {
  reviewHelp.hidden = Number(studyCount.value) < 10;
});

// ----- 9주차: 선택에 따라 열리는 조건부 입력(복습 알림 시간대) -----
const studyReminderOption = document.querySelector("#studyReminderOption");
const studyReminderOptions = document.querySelector("#studyReminderOptions");
const studyReminderTimeInputs = [
  ...document.querySelectorAll('input[name="reminder-time"]')
];

function syncStudyReminderFields() {
  const open = studyReminderOption.checked;
  studyReminderOption.setAttribute("aria-expanded", String(open));
  studyReminderOptions.hidden = !open;
  studyReminderTimeInputs.forEach(function (input) {
    input.disabled = !open;
  });
}

function studyReminderTimeLabel() {
  const checked = studyReminderTimeInputs.find(function (input) {
    return input.checked;
  });
  return checked ? checked.value : "";
}

studyReminderOption.addEventListener("change", syncStudyReminderFields);
syncStudyReminderFields();

document.querySelector("#studyBack2").addEventListener("click", function () {
  showStudyStep(1);
});

// 13주차: 복구할 때도 같은 요약을 다시 만들 수 있도록 함수로 분리했습니다.
function updateStudySummary() {
  const reminderText = studyReminderOption.checked
    ? ` · 알림 ${studyReminderTimeLabel()} 받기`
    : "";

  studySummary.textContent =
    `${studyName.value.trim()} · ${studyDate.value} 시작 · 하루 ${studyCount.value}개${reminderText}`;
}

document.querySelector("#studyNext2").addEventListener("click", function () {
  updateStudySummary();
  showStudyStep(3);
});

document.querySelector("#studyBack3").addEventListener("click", function () {
  showStudyStep(2);
});

// ----- 9주차: 제출 상태(저장 중·완료·실패)와 다시 시도 -----
// 주소에 ?list-error=1을 붙이면 저장 실패 상황을 테스트할 수 있습니다.
const forceStudySaveFailure = new URLSearchParams(location.search).has("list-error");

function setStudySubmitState(loading, message) {
  studyForm.setAttribute("aria-busy", String(loading));
  studyComplete.disabled = loading;
  draftDiscard.disabled = loading;
  studyComplete.textContent = loading ? "저장하는 중…" : "학습 시작하기";
  studySubmitStatus.textContent = message;
}

function wait(milliseconds) {
  return new Promise(function (resolve) {
    window.setTimeout(resolve, milliseconds);
  });
}

async function persistStudyEntry(entry) {
  await wait(500);

  if (forceStudySaveFailure) {
    throw new Error("수업용 저장 실패");
  }

  addMyList(entry);

  // 13주차: 브라우저에 저장하지 못하면 방금 넣은 항목을 되돌리고 실패로 처리합니다.
  if (!saveMyLists()) {
    myLists.pop();
    renderMyLists();
    throw new Error("목록 저장 실패");
  }
}

// 1·2단계에서 Enter를 눌러도 같은 다음 단계 검사가 실행되도록 submit을 가로챕니다.
studyForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (currentStep === 1) {
    document.querySelector("#studyNext1").click();
    return;
  }

  if (currentStep === 2) {
    document.querySelector("#studyNext2").click();
    return;
  }

  if (currentStep !== 3) {
    return;
  }

  if (!validateStudyName()) {
    showStudyStep(1);
    window.requestAnimationFrame(function () {
      studyName.focus();
    });
    return;
  }

  const entry = {
    name: studyName.value.trim(),
    date: studyDate.value,
    count: studyCount.value,
    reminder: studyReminderOption.checked ? studyReminderTimeLabel() : ""
  };

  setStudySubmitState(true, "단어장을 저장하고 있습니다.");

  try {
    await persistStudyEntry(entry);
    clearDraft();
    selectMyListFilter("all");
    setStudySubmitState(false, "단어장을 저장했습니다.");
    document.querySelector("#completeMessage").textContent =
      `'${entry.name}' 단어장이 만들어졌습니다. 오늘 외울 단어 ${entry.count}개를 바로 확인해 보세요.`;
    showStudyStep(4);
  } catch {
    setStudySubmitState(
      false,
      "저장하지 못했습니다. 입력한 내용은 그대로 두었습니다. 다시 시도해 주세요."
    );
  }
});

document.querySelector("#studyRestart").addEventListener("click", function () {
  clearDraft();
  studyForm.reset();
  syncStudyReminderFields();

  reviewHelp.hidden = true;
  studySummary.textContent = "";
  clearStudyError();
  setStudySubmitState(false, "");

  showStudyStep(1);
  studyName.focus();
});

// ----- 13주차: 작성 중인 값과 1~3단계 위치를 현재 탭에 임시 보관·복구 -----
// 완료된 단어장 목록(localStorage)과 달리, 작성 중인 초안은 현재 탭의 sessionStorage에만 둡니다.
const draftKey = "vocab-study-draft-v1";
const draftStatus = document.querySelector("#draftStatus");
const draftDiscard = document.querySelector("#draftDiscard");
const draftDiscardHelp = document.querySelector("#draftDiscardHelp");
const reminderTimes = ["아침", "오후", "저녁"];

function getDraftValues() {
  return {
    name: studyName.value,
    date: studyDate.value,
    count: studyCount.value,
    reminder: studyReminderOption.checked,
    reminderTime: studyReminderTimeLabel(),
    step: currentStep
  };
}

// 빈 기본 양식은 보관하지 않습니다. 그래야 다음 방문에 복구할 내용이 있는 것처럼 보이지 않습니다.
function hasDraftInput(draft) {
  return Boolean(draft.name || draft.date || draft.count !== "5" || draft.reminder);
}

function saveDraft() {
  const draft = getDraftValues();
  if (!hasDraftInput(draft)) {
    clearDraft();
    return;
  }

  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
    const savedMessage = "작성 내용을 임시 보관했어요.";
    if (draftStatus.textContent !== savedMessage) {
      draftStatus.textContent = savedMessage;
    }
  } catch {
    draftStatus.textContent =
      "작성 내용을 임시 보관하지 못했어요. 새로고침하면 작성 내용이 사라질 수 있어요.";
  }
}

// input은 글자 입력, change는 선택 상자·체크박스·라디오 변경 때 일어납니다.
studyForm.addEventListener("input", saveDraft);
studyForm.addEventListener("change", saveDraft);

// 저장소가 비었거나 값이 손상됐으면 null을 돌려 빈 첫 단계에서 시작합니다.
function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.name !== "string") {
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

function restoreDraft() {
  const draft = readDraft();
  if (!draft) return;

  // 학습 흐름은 동의 후에만 열리므로, 초안이 있으면 동의 상태와 흐름 영역도 함께 되돌립니다.
  agreeCheck.checked = true;
  handleAgreeChange();
  studyFlow.hidden = false;

  // 자바스크립트로 value를 바꾸면 input 이벤트가 일어나지 않으므로 글자 수·도움말을 직접 갱신합니다.
  studyName.value = draft.name.slice(0, 20);
  updateStudyNameExperience();
  studyDate.value = /^\d{4}-\d{2}-\d{2}$/.test(draft.date) ? draft.date : "";

  // 화면에서 허용한 값만 사용하고, 다른 값이면 기본값으로 맞춥니다.
  studyCount.value = ["5", "10", "20"].includes(draft.count) ? draft.count : "5";
  reviewHelp.hidden = Number(studyCount.value) < 10;

  studyReminderOption.checked = draft.reminder === true;
  const time = reminderTimes.includes(draft.reminderTime) ? draft.reminderTime : "오후";
  studyReminderTimeInputs.forEach(function (input) {
    input.checked = input.value === time;
  });
  syncStudyReminderFields();

  // 이름(2자 이상)과 시작일이 있어야 1단계를 통과할 수 있으므로, 조건이 맞지 않으면 1단계로 돌아갑니다.
  const validStep = Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 3;
  const canPassStep1 = studyName.value.trim().length >= 2 && Boolean(studyDate.value);
  const step = validStep && canPassStep1 ? draft.step : 1;

  if (step === 3) updateStudySummary();
  showStudyStep(step);

  // showStudyStep이 초안을 다시 보관하므로, 복구 안내는 그다음에 적습니다.
  draftStatus.textContent = `작성 내용을 불러왔어요. ${step}단계부터 이어서 작성하세요.`;
  draftDiscard.hidden = false;
  draftDiscardHelp.hidden = false;
}

function clearDraft() {
  try {
    sessionStorage.removeItem(draftKey);
  } catch {
    // 저장소를 쓸 수 없는 경우에도 화면 정리는 계속합니다.
  }
  draftDiscard.hidden = true;
  draftDiscardHelp.hidden = true;
  draftStatus.textContent = "";
}

draftDiscard.addEventListener("click", function () {
  // 저장하는 중에는 양식을 비우지 않습니다.
  if (studyForm.getAttribute("aria-busy") === "true") return;

  clearDraft();
  studyForm.reset();
  syncStudyReminderFields();
  reviewHelp.hidden = true;
  studySummary.textContent = "";
  clearStudyError();
  setStudySubmitState(false, "");

  showStudyStep(1);
  draftStatus.textContent = "처음부터 입력할 수 있어요.";
  studyName.focus();
});

restoreDraft();

// ----- 중간고사: 내 단어장 목록 -----
// 7주차 흐름의 끝(학습 시작하기)에 연결됩니다. 완료할 때마다 목록에
// 추가되고, 목록에서 다시 열어 보거나 삭제(취소)할 수 있습니다.

const myListsEmpty = document.querySelector("#myListsEmpty");
const myListsEmptyText = document.querySelector("#myListsEmptyText");
const myListsEmptyAction = document.querySelector("#myListsEmptyAction");
const myListStatus = document.querySelector("#myListStatus");
const myListsContainer = document.querySelector("#myListsContainer");
const myListDetail = document.querySelector("#myListDetail");
const myListDetailText = document.querySelector("#myListDetailText");

// 13주차: 완료된 단어장은 새로고침 뒤에도 남도록 localStorage에 보관합니다.
const myListsKey = "vocab-my-lists-v1";

function loadMyLists() {
  try {
    const saved = JSON.parse(localStorage.getItem(myListsKey));
    if (!Array.isArray(saved)) return [];
    return saved.filter(function (list) {
      return list && Number.isInteger(list.id) && typeof list.name === "string";
    }).map(function (list) {
      // 14주차: 외운 단어 기록이 없거나 손상됐으면 빈 목록으로 시작합니다.
      const learned = Array.isArray(list.learned)
        ? list.learned.filter(function (word) { return typeof word === "string"; })
        : [];
      return { ...list, learned: learned };
    });
  } catch {
    return [];
  }
}

function saveMyLists() {
  try {
    localStorage.setItem(myListsKey, JSON.stringify(myLists));
    return true;
  } catch {
    return false;
  }
}

let myLists = loadMyLists();
let nextListId = myLists.reduce(function (max, list) {
  return Math.max(max, list.id);
}, 0) + 1;
let openDetailId = null;

// ----- 10주차: 알림 설정 여부로 목록 범위 좁히기 -----
const myListFilterButtons = document.querySelectorAll(".my-list-filter");
let currentListFilter = "all";

function getVisibleMyLists() {
  return myLists.filter(function (list) {
    if (currentListFilter === "reminder") return !!list.reminder;
    if (currentListFilter === "none") return !list.reminder;
    return true;
  });
}

// ----- 12주차: 데이터 한 건으로 카드 한 장을 만드는 함수 -----
// textContent만 사용하므로 별도의 이스케이프 처리가 필요 없습니다.
function createMyListCard(list) {
  const card = document.createElement("li");
  card.className = list.completed ? "my-list-item is-completed" : "my-list-item";
  card.dataset.id = list.id;

  const top = document.createElement("div");
  top.className = "my-list-item-top";

  const state = document.createElement("span");
  state.className = "my-list-state";
  state.textContent = list.completed ? "완료" : "학습 중";
  top.append(state);

  const createdDate = new Date(list.createdAt);
  if (!Number.isNaN(createdDate.getTime())) {
    const time = document.createElement("time");
    time.className = "my-list-created";
    time.dateTime = createdDate.toISOString();
    time.textContent = new Intl.DateTimeFormat("ko-KR", {
      year: "numeric", month: "long", day: "numeric"
    }).format(createdDate) + " 생성";
    top.append(time);
  }

  const info = document.createElement("div");
  info.className = "my-list-info";
  const title = document.createElement("strong");
  title.textContent = list.name;
  const meta = document.createElement("span");
  const reminderText = list.reminder ? ` · 알림 ${list.reminder} 받기` : "";
  meta.textContent = `${list.date} 시작 · 하루 ${list.count}개${reminderText}`;
  info.append(title, meta);

  const actions = document.createElement("div");
  actions.className = "my-list-actions";

  const openButton = document.createElement("button");
  openButton.type = "button";
  openButton.className = "secondary-button";
  openButton.dataset.action = "open";
  openButton.textContent = "열기";

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "secondary-button";
  toggleButton.dataset.action = "toggle";
  toggleButton.textContent = list.completed ? "학습 중으로 되돌리기" : "학습 완료로 표시";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "text-button";
  deleteButton.dataset.action = "delete";
  deleteButton.textContent = "삭제";

  actions.append(openButton, toggleButton, deleteButton);
  card.append(top, info, actions);
  return card;
}

// 목록 상태(비어 있음 / 항목 있음 / 필터 결과 없음)에 맞게 화면을 다시 그립니다.
function renderMyLists() {
  const visibleLists = getVisibleMyLists();
  const trulyEmpty = myLists.length === 0;

  myListsEmpty.hidden = visibleLists.length !== 0;
  myListsContainer.hidden = visibleLists.length === 0;

  if (visibleLists.length === 0) {
    myListsEmptyText.textContent = trulyEmpty
      ? "아직 만든 단어장이 없습니다. 학습을 시작하면 여기에 추가됩니다."
      : "선택한 조건에 맞는 단어장이 없습니다. 다른 조건을 선택해 보세요.";
    myListsEmptyAction.textContent = trulyEmpty ? "학습 시작하러 가기" : "전체 보기";
    myListsEmptyAction.href = trulyEmpty ? "#interaction-practice" : "#myLists";
  }

  myListsContainer.innerHTML = "";
  visibleLists.forEach(function (list) {
    myListsContainer.append(createMyListCard(list));
  });
}

function addMyList(entry) {
  myLists.push({
    id: nextListId,
    name: entry.name,
    date: entry.date,
    count: entry.count,
    reminder: entry.reminder || "",
    completed: false,
    learned: [],
    createdAt: new Date().toISOString()
  });
  nextListId += 1;
  renderMyLists();
}

// 목록 안의 열기·삭제 버튼은 나중에 생성되므로, 부모 요소에서
// 이벤트 위임(event delegation)으로 한 번에 처리합니다.
myListsContainer.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const item = button.closest(".my-list-item");
  const id = Number(item.dataset.id);
  const list = myLists.find(function (entry) {
    return entry.id === id;
  });

  if (button.dataset.action === "open") {
    openMyListDetail(id);
    return;
  }

  // ----- 12주차: 완료 여부를 반대로 바꾸고 같은 카드의 버튼으로 초점을 유지 -----
  if (button.dataset.action === "toggle") {
    list.completed = !list.completed;
    saveMyLists();
    renderMyLists();
    if (openDetailId === id) renderMyListDetail(list);

    const refreshedItem = myListsContainer.querySelector(`.my-list-item[data-id="${id}"]`);
    const refreshedToggle = refreshedItem
      ? refreshedItem.querySelector('button[data-action="toggle"]')
      : null;
    refreshedToggle?.focus();
    return;
  }

  if (button.dataset.action === "delete") {
    const itemsBeforeDelete = [...myListsContainer.querySelectorAll(".my-list-item")];
    const deletedIndex = itemsBeforeDelete.findIndex(function (el) {
      return Number(el.dataset.id) === id;
    });

    myLists = myLists.filter(function (entry) {
      return entry.id !== id;
    });
    saveMyLists();
    renderMyLists();

    // 삭제한 단어장을 상세 화면으로 보고 있었다면 상세 화면도 닫습니다.
    if (openDetailId === id) {
      closeMyListDetail();
    }

    // 삭제 후에도 초점을 잃지 않도록, 같은 자리의 다음 항목이나 선택된 필터로 옮겨 줍니다.
    const itemsAfterDelete = [...myListsContainer.querySelectorAll(".my-list-item")];
    const nextItem = itemsAfterDelete[deletedIndex] || itemsAfterDelete[deletedIndex - 1];
    const nextButton = nextItem ? nextItem.querySelector('button[data-action="delete"]') : null;
    const selectedFilter = document.querySelector('.my-list-filter[aria-pressed="true"]');
    (nextButton || selectedFilter)?.focus();
  }
});

document.querySelector("#myListDetailClose").addEventListener("click", closeMyListDetail);

// ----- 14주차(E2): 열기를 누르면 오늘 외울 단어와 알림 상태를 보여 줍니다 -----
// 13주차 1차 테스트에서 P01이 "열기를 눌러도 다음 동작이 없다"고 답해,
// 단어장을 만든 뒤 실제로 외울 단어가 보이도록 했습니다.
const myListDetailTitle = document.querySelector("#myListDetailTitle");
const myListReminderText = document.querySelector("#myListReminderText");
const myListProgress = document.querySelector("#myListProgress");
const myListWords = document.querySelector("#myListWords");

const wordBank = [
  ["achieve", "달성하다"], ["available", "이용할 수 있는"], ["benefit", "이익, 혜택"],
  ["budget", "예산"], ["candidate", "후보자"], ["confirm", "확인하다"],
  ["contract", "계약(서)"], ["deadline", "마감 기한"], ["deliver", "배달하다"],
  ["department", "부서"], ["efficient", "효율적인"], ["employee", "직원"],
  ["estimate", "견적, 추정하다"], ["expand", "확장하다"], ["facility", "시설"],
  ["improve", "개선하다"], ["include", "포함하다"], ["invoice", "청구서"],
  ["maintain", "유지하다"], ["manage", "관리하다"], ["negotiate", "협상하다"],
  ["notice", "공지, 알아차리다"], ["opportunity", "기회"], ["participate", "참가하다"],
  ["policy", "정책"], ["prefer", "선호하다"], ["prepare", "준비하다"],
  ["purchase", "구매하다"], ["quality", "품질"], ["receipt", "영수증"],
  ["recommend", "추천하다"], ["reduce", "줄이다"], ["require", "요구하다"],
  ["refund", "환불하다"], ["reserve", "예약하다"], ["schedule", "일정"],
  ["submit", "제출하다"], ["supply", "공급하다"], ["survey", "설문 조사"],
  ["update", "갱신하다"]
];

// 단어장마다 시작 위치를 다르게 잡아, 하루 학습량만큼 단어를 고릅니다.
function getListWords(list) {
  const count = Math.min(Number(list.count) || 5, wordBank.length);
  const start = ((list.id - 1) * count) % wordBank.length;
  return Array.from({ length: count }, function (_, index) {
    return wordBank[(start + index) % wordBank.length];
  });
}

function renderMyListProgress(list) {
  const total = getListWords(list).length;
  const learnedCount = list.learned.length;
  myListProgress.textContent = learnedCount >= total
    ? `오늘 단어 ${total}개를 모두 외웠어요. 목록에서 '학습 완료로 표시'를 눌러 마무리하세요.`
    : `오늘 외운 단어 ${learnedCount} / ${total}개 · 외운 단어에 체크하세요.`;
}

function renderMyListDetail(list) {
  const stateText = list.completed ? "완료" : "학습 중";
  myListDetailTitle.textContent = list.name;
  myListDetailText.textContent = `${list.date} 시작 · 하루 ${list.count}개 · ${stateText}`;

  renderMyListReminder(list);

  myListWords.innerHTML = "";
  getListWords(list).forEach(function (pair) {
    const item = document.createElement("li");
    const learned = list.learned.includes(pair[0]);
    item.className = learned ? "word-card is-learned" : "word-card";

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = pair[0];
    checkbox.checked = learned;

    const english = document.createElement("span");
    english.className = "word-en";
    english.lang = "en";
    english.textContent = pair[0];

    // 발음기호는 사전 API에서 받아 오면 채웁니다.
    const phonetic = document.createElement("span");
    phonetic.className = "word-phonetic";
    phonetic.lang = "en";

    const korean = document.createElement("span");
    korean.className = "word-ko";
    korean.textContent = pair[1];

    const dictKorean = document.createElement("span");
    dictKorean.className = "word-dict-ko";

    const definition = document.createElement("span");
    definition.className = "word-def";
    definition.lang = "en";

    const mark = document.createElement("span");
    mark.className = "word-mark";
    mark.textContent = "외웠어요";

    item.dataset.word = pair[0];
    // 영어 단어와 발음기호를 한 줄로 묶어, 좁은 카드에서는 발음기호가 다음 줄로 내려가게 합니다.
    const head = document.createElement("span");
    head.className = "word-head";
    head.append(english, phonetic);

    label.append(checkbox, head, korean, dictKorean, definition, mark);
    item.append(label);
    myListWords.append(item);
  });

  renderMyListProgress(list);
  fillDictionary(list);
}

// 모달을 닫으면 열었던 버튼으로 초점을 돌려줍니다.
let detailOpener = null;

function openMyListDetail(id) {
  const list = myLists.find(function (entry) {
    return entry.id === id;
  });
  if (!list) return;

  // 이미 열린 창에서 다른 단어장으로 바꿀 때는 처음 연 버튼을 그대로 기억합니다.
  if (!myListDetail.open) detailOpener = document.activeElement;
  openDetailId = id;
  renderMyListDetail(list);
  if (!myListDetail.open) myListDetail.showModal();
  // 키보드·화면 낭독기 사용자도 열린 모달의 제목부터 읽도록 초점을 둡니다.
  myListDetailTitle.focus();
}

function closeMyListDetail() {
  if (myListDetail.open) myListDetail.close();
}

// Esc·닫기 버튼·바깥 클릭 모두 close 이벤트로 모아 정리합니다.
myListDetail.addEventListener("close", function () {
  // 닫히자마자 알림을 눌러 다시 열었다면, 늦게 도착한 close 이벤트가 새 상태를 지우지 않게 합니다.
  if (myListDetail.open) return;
  openDetailId = null;
  const fallback = document.querySelector('.my-list-filter[aria-pressed="true"]');
  (detailOpener && detailOpener.isConnected ? detailOpener : fallback)?.focus();
  detailOpener = null;
});

// 모달 바깥(어두운 배경)을 누르면 닫습니다. 배경 클릭은 dialog 자신이 target이 됩니다.
myListDetail.addEventListener("click", function (event) {
  if (event.target === myListDetail) closeMyListDetail();
});

// ----- 기말: 탭이 열려 있을 때 복습 시간을 브라우저 알림으로 알려 주기 -----
// 14주차까지는 알림 시간대를 정해도 화면에 상태만 보였습니다.
// 서버가 없어 탭을 닫으면 보낼 수 없으므로, 열려 있는 동안만 30초마다 시간을 확인합니다.
// 주소에 ?notify-now=1을 붙이면 시간대와 상관없이 바로 알림 조건을 확인할 수 있습니다.
const myListNotify = document.querySelector("#myListNotify");
const myListNotifyText = document.querySelector("#myListNotifyText");
const myListNotifyButton = document.querySelector("#myListNotifyButton");
const notifiedKey = "vocab-notified-v1";
const forceNotifyNow = new URLSearchParams(location.search).has("notify-now");
const reminderHours = { 아침: 8, 오후: 14, 저녁: 20 };
const reminderClock = { 아침: "아침 8시", 오후: "오후 2시", 저녁: "저녁 8시" };
const notifySupported = "Notification" in window;

function todayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function remainingWords(list) {
  return Math.max(getListWords(list).length - list.learned.length, 0);
}

function renderMyListReminder(list) {
  if (!list.reminder) {
    myListReminderText.textContent = "복습 알림 없음 · 알림은 새 단어장을 만들 때 '복습 알림도 함께 받을게요'에서 정할 수 있어요.";
    myListNotify.hidden = true;
    return;
  }

  const clock = reminderClock[list.reminder];
  myListReminderText.textContent =
    `복습 알림 설정됨: 매일 ${clock} · 오늘 남은 단어 ${remainingWords(list)}개`;
  myListNotify.hidden = false;
  myListNotifyButton.hidden = false;

  if (!notifySupported) {
    myListNotifyText.textContent = "이 브라우저는 알림을 지원하지 않아요. 화면의 남은 단어 수로 확인해 주세요.";
    myListNotifyButton.hidden = true;
  } else if (Notification.permission === "granted") {
    myListNotifyText.textContent = `브라우저 알림 켜짐 · 이 탭이 열려 있으면 매일 ${clock}에 알려 드려요.`;
    myListNotifyButton.textContent = "테스트 알림 보내기";
  } else if (Notification.permission === "denied") {
    myListNotifyText.textContent = "브라우저에서 알림이 차단돼 있어요. 주소창 왼쪽 아이콘을 눌러 알림을 '허용'으로 바꿔 주세요.";
    myListNotifyButton.hidden = true;
  } else {
    myListNotifyText.textContent = "알림을 받으려면 브라우저 알림을 켜 주세요. 탭이 열려 있을 때만 알려 드려요.";
    myListNotifyButton.textContent = "브라우저 알림 켜기";
  }
}

function sendReminder(list) {
  try {
    const notification = new Notification(`단어장 복습 시간이에요 · ${list.name}`, {
      body: `오늘 외울 단어 ${remainingWords(list)}개가 남았어요. 눌러서 바로 확인해 보세요.`,
      icon: "assets/images/favicon.svg",
      tag: `vocab-list-${list.id}`
    });
    // 알림을 누르면 이 탭으로 돌아와 그 단어장을 엽니다.
    notification.addEventListener("click", function () {
      window.focus();
      openMyListDetail(list.id);
      notification.close();
    });
    return true;
  } catch {
    // 휴대폰 Chrome처럼 페이지에서 바로 알림을 만들 수 없는 브라우저도 있습니다.
    return false;
  }
}

function loadNotified() {
  try {
    const saved = JSON.parse(localStorage.getItem(notifiedKey));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

// 하루에 한 번만, 설정한 시각부터 1시간 안에 탭이 열려 있으면 알립니다.
function checkReminders() {
  if (!notifySupported || Notification.permission !== "granted") return;
  const now = new Date();
  const today = todayText();
  const notified = loadNotified();
  let changed = false;

  myLists.forEach(function (list) {
    const hour = reminderHours[list.reminder];
    if (hour === undefined || list.completed || list.date > today) return;
    if (notified[list.id] === today || remainingWords(list) === 0) return;
    const minutes = now.getHours() * 60 + now.getMinutes() - hour * 60;
    if (!forceNotifyNow && (minutes < 0 || minutes >= 60)) return;
    if (sendReminder(list)) {
      notified[list.id] = today;
      changed = true;
    }
  });

  if (changed) {
    try {
      localStorage.setItem(notifiedKey, JSON.stringify(notified));
    } catch {
      // 기록하지 못하면 같은 시간대에 한 번 더 알릴 수 있습니다.
    }
  }
}

myListNotifyButton.addEventListener("click", async function () {
  const list = myLists.find(function (entry) {
    return entry.id === openDetailId;
  });
  if (!list || !notifySupported) return;

  if (Notification.permission === "granted") {
    myListNotifyText.textContent = sendReminder(list)
      ? "테스트 알림을 보냈어요. 화면 구석에 알림이 보이지 않으면 컴퓨터의 알림 설정을 확인해 주세요."
      : "이 브라우저에서는 페이지에서 알림을 보낼 수 없어요.";
    return;
  }

  await Notification.requestPermission();
  renderMyListReminder(list);
  checkReminders();
  // 차단을 골라 버튼이 사라지면 초점이 갈 곳을 잃지 않도록 제목으로 옮깁니다.
  if (myListNotifyButton.hidden) {
    myListDetailTitle.focus();
  }
});

window.setInterval(checkReminders, 30000);
document.addEventListener("visibilitychange", checkReminders);
checkReminders();

// ----- 14주차: 무료 사전 API로 한국어 뜻·발음·영어 뜻 불러오기 -----
// 한국어 뜻: MyMemory 번역 API(키 없음, 하루 약 5,000자). 발음·영어 뜻: Free Dictionary API.
// 번역 결과는 "베네피트"처럼 품질이 고르지 않아, 기본 뜻(wordBank)은 그대로 두고
// 사전 후보를 "사전" 참고 뜻으로 덧붙입니다. 실패하면 기본 뜻만 보이고, 받은 결과는 저장해 다시 부르지 않습니다.
// 주소에 ?dict-error=1을 붙이면 사전 연결 실패를 테스트할 수 있습니다.
const myListDictStatus = document.querySelector("#myListDictStatus");
const dictCacheKey = "vocab-dict-cache-v2";
const forceDictFailure = new URLSearchParams(location.search).has("dict-error");

function loadDictCache() {
  try {
    const saved = JSON.parse(localStorage.getItem(dictCacheKey));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

let dictCache = loadDictCache();

function saveDictCache() {
  try {
    localStorage.setItem(dictCacheKey, JSON.stringify(dictCache));
  } catch {
    // 저장하지 못해도 화면에는 이미 받은 뜻을 보여 줍니다.
  }
}

async function fetchJson(url) {
  if (forceDictFailure) throw new Error("수업용 사전 연결 실패");
  const controller = new AbortController();
  const timer = window.setTimeout(function () { controller.abort(); }, 6000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error("사전 응답 오류");
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchKorean(word) {
  const data = await fetchJson(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en%7Cko`
  );
  const candidates = [data && data.responseData ? data.responseData.translatedText : ""]
    .concat((data && data.matches || []).map(function (match) { return match.translation; }));
  // 한도를 넘으면 영어 경고 문장이 오므로, 한글로 된 짧은 후보만 중복 없이 최대 3개 고릅니다.
  const meanings = [];
  candidates.forEach(function (text) {
    const clean = String(text || "").replace(/[,.;:!?]+$/, "").trim();
    const isSentence = /(시오|니다|[게세어아해죠]요)$/.test(clean);
    if (/^[가-힣\s()/]+$/.test(clean) && clean.length <= 12 && !isSentence
      && !meanings.includes(clean) && meanings.length < 3) {
      meanings.push(clean);
    }
  });
  if (meanings.length === 0) throw new Error("한국어 뜻 없음");
  return meanings;
}

async function fetchEnglish(word) {
  const data = await fetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  const entry = Array.isArray(data) ? data[0] : null;
  if (!entry) throw new Error("영어 뜻 없음");
  const meaning = entry.meanings && entry.meanings[0];
  const phonetic = entry.phonetic
    || (entry.phonetics || []).map(function (item) { return item.text; }).find(Boolean)
    || "";
  return {
    phonetic: phonetic,
    pos: meaning ? meaning.partOfSpeech : "",
    def: meaning && meaning.definitions[0] ? meaning.definitions[0].definition : ""
  };
}

async function lookupWord(word) {
  const cached = dictCache[word];
  if (cached && cached.ko && cached.en) return cached;

  const results = await Promise.allSettled([
    cached && cached.ko ? Promise.resolve(cached.ko) : fetchKorean(word),
    cached && cached.en ? Promise.resolve(cached.en) : fetchEnglish(word)
  ]);
  const entry = {
    ko: results[0].status === "fulfilled" ? results[0].value : "",
    en: results[1].status === "fulfilled" ? results[1].value : null
  };
  if (entry.ko || entry.en) {
    dictCache[word] = entry;
    saveDictCache();
  }
  return entry;
}

function applyDictionary(word, entry) {
  const card = myListWords.querySelector(`.word-card[data-word="${word}"]`);
  if (!card) return;
  if (entry.ko) card.querySelector(".word-dict-ko").textContent = `사전: ${entry.ko.join(" · ")}`;
  if (entry.en) {
    card.querySelector(".word-phonetic").textContent = entry.en.phonetic;
    const def = entry.en.def.length > 90 ? entry.en.def.slice(0, 87) + "…" : entry.en.def;
    card.querySelector(".word-def").textContent = entry.en.pos ? `${entry.en.pos} · ${def}` : def;
  }
}

async function fillDictionary(list) {
  const listId = list.id;
  const words = getListWords(list).map(function (pair) { return pair[0]; });
  myListDictStatus.textContent = "사전에서 한국어 뜻과 발음을 불러오는 중이에요…";

  const entries = await Promise.all(words.map(function (word) {
    return lookupWord(word).then(function (entry) {
      // 불러오는 사이 다른 단어장을 열었다면 화면을 바꾸지 않습니다.
      if (openDetailId === listId) applyDictionary(word, entry);
      return entry;
    });
  }));

  if (openDetailId !== listId) return;
  const koCount = entries.filter(function (entry) { return entry.ko; }).length;
  myListDictStatus.textContent = koCount === words.length
    ? "굵은 뜻은 단어장 기본 뜻, '사전'은 MyMemory 번역 사전 후보, 발음·영어 뜻은 Free Dictionary API예요."
    : koCount === 0
      ? "사전에 연결하지 못해 기본 뜻을 보여 드려요. 잠시 뒤 다시 열면 다시 불러옵니다."
      : `일부 단어(${words.length - koCount}개)는 사전에 연결하지 못해 기본 뜻을 보여 드려요.`;
}

myListWords.addEventListener("change", function (event) {
  const list = myLists.find(function (entry) {
    return entry.id === openDetailId;
  });
  if (!list || event.target.type !== "checkbox") return;

  const word = event.target.value;
  list.learned = event.target.checked
    ? list.learned.concat(word)
    : list.learned.filter(function (item) { return item !== word; });
  saveMyLists();

  event.target.closest(".word-card").classList.toggle("is-learned", event.target.checked);
  renderMyListProgress(list);
  renderMyListReminder(list);
});

// 14주차 수업 예제(05·06) 적용: 저장 뒤 필터 때문에 새 단어장이 가려지지 않도록 '전체'를 고릅니다.
function selectMyListFilter(filter) {
  currentListFilter = filter;
  myListFilterButtons.forEach(function (button) {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderMyLists();
}

document.querySelector("#studyOpenList").addEventListener("click", function () {
  const newest = myLists[myLists.length - 1];
  if (!newest) return;
  selectMyListFilter("all");
  openMyListDetail(newest.id);
});

myListFilterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentListFilter = button.dataset.filter;

    myListFilterButtons.forEach(function (item) {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    renderMyLists();

    const count = getVisibleMyLists().length;
    const filterName = button.textContent.trim();
    myListStatus.textContent = count > 0
      ? `${filterName} 단어장 ${count}개가 표시됩니다.`
      : `${filterName} 단어장이 없습니다. 다른 조건을 선택해 보세요.`;
  });
});

// 13주차: 저장해 둔 목록으로 첫 화면을 그립니다.
renderMyLists();

// ----- 11주차: 결과가 없을 때 전체 보기로 돌아가기 -----
myListsEmptyAction.addEventListener("click", function (event) {
  if (myLists.length === 0) {
    return;
  }

  event.preventDefault();
  const allButton = document.querySelector('.my-list-filter[data-filter="all"]');
  allButton.click();
  allButton.focus();
});

// ----- 10주차: 메뉴와 현재 위치 -----

const navLinks = document.querySelectorAll("#mainNav a");

function updateCurrentNav() {
  const currentHash = window.location.hash;

  navLinks.forEach(function (link) {
    const current = currentHash
      ? link.getAttribute("href") === currentHash
      : link === navLinks[0];

    link.classList.toggle("is-current", current);

    if (current) {
      // 한 페이지 안에서 이동하는 메뉴이므로 "page"가 아닌 "location"을 씁니다.
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const currentLink = document.querySelector('#mainNav a[aria-current="location"]');
  const pageName = currentLink ? currentLink.textContent.trim() : "서비스 정보";
  document.title = `${pageName} | 단어장`;
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

// ----- 10주차: 모바일 메뉴 열고 닫기 -----

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("is-open");

  menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// ----- 11주차: 열린 모바일 메뉴를 Esc로 닫고 메뉴 버튼으로 초점 복귀 -----
document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape" || !mainNav.classList.contains("is-open")) {
    return;
  }

  mainNav.classList.remove("is-open");
  menuToggle.textContent = "메뉴 열기";
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.focus();
});

// 목적지를 선택하면 모바일 메뉴를 닫습니다.
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("is-open");
    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
