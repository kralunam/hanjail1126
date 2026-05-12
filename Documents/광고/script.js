// script.js
(() => {
  const blocker = document.getElementById("blocker");
  const okBtn = document.getElementById("okBtn");
  const noBtn = document.getElementById("noBtn");
  const title = document.querySelector(".rainbow-text");
  const desc = document.querySelector(".bdesc");

  // 확인 버튼
  okBtn.addEventListener("click", () => {
    blocker.classList.remove("open");
  });

  // 거절 버튼 로직
  let rejectCount = 0;
  noBtn.addEventListener("click", () => {
    rejectCount++;

    if (rejectCount === 1) {
      title.textContent = "진심입니까?";
      desc.innerHTML = "제작자가 이 페이지를 만드느라<br>3일 동안 라면만 먹었습니다.<br>그래도 나가시겠습니까?";
      noBtn.textContent = "네, 나갑니다";
    } else if (rejectCount === 2) {
      title.textContent = "타협합시다!!";
      desc.innerHTML = "그럼 딱 <span style='color:red'>10초</span>만 보세요.<br>10초는 인생에서 아주 짧은 시간입니다.<br>손해 볼 거 없잖아요?";
      noBtn.textContent = "싫다고";
      okBtn.textContent = "10초만 봐준다";
      okBtn.style.fontSize = "1.3em";
      okBtn.style.background = "red";
    } else {
      alert("이기적인 사람...\n하지만 당신의 그 냉철함...\n이터널 리턴에 딱 필요한 인재상입니다.\n(입장시킵니다)");
      blocker.classList.remove("open");
    }
  });
})();