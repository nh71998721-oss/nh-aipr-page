const projects = {
  arrival: {
    title: "첫 직관 가이드",
    problem: "처음 방문한 팬의 입장 게이트와 좌석 위치 문의가 경기 직전에 집중됐습니다.",
    action: "경기장 입구에서 좌석까지 직접 걸으며 헷갈리는 분기점을 찾았습니다. 예매 확인 메시지에 모바일 안내도를 연결하고, 현장 표지판과 같은 색을 적용했습니다.",
    outcome: "홈경기 4회 시범 운영에서 경기당 입장·좌석 문의가 직전 4경기 평균 80건에서 58건으로 줄었습니다."
  },
  return: {
    title: "두 번째 킥오프",
    problem: "첫 구매 팬이 다음 홈경기 일정을 언제 확인하는지 알기 어려웠습니다.",
    action: "수신에 동의한 첫 구매 관람객에게 경기 다음 날 다음 홈경기 일정과 지난번 좌석 주변의 예매 정보를 안내했습니다.",
    outcome: "안내를 받은 500명 중 80명(16%)이 30일 이내 다시 예매했습니다."
  },
  local: {
    title: "동네가 홈이다",
    problem: "경기장 주변 상점을 모르는 관람객은 킥오프 직전에 도착해 경기가 끝나면 곧장 돌아갔습니다.",
    action: "동네 카페와 식당 8곳을 묶어 도보 코스를 만들고, 경기 당일 티켓을 보여주면 쓸 수 있는 혜택을 안내했습니다.",
    outcome: "홈경기 3회 동안 제휴 혜택 216건이 사용됐습니다."
  }
};

const dialog = document.querySelector("#project-dialog");
const title = document.querySelector("#project-title");
const details = document.querySelector("#project-details");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    title.textContent = project.title;
    details.replaceChildren();
    for (const [label, key] of [["과제", "problem"], ["기획·실행", "action"], ["가상 성과", "outcome"]]) {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = project[key];
      details.append(term, description);
    }
    dialog.showModal();
  });
});
