'use strict';

(function () {
  // DOM 안전 확보 (defer 덕분에 이미 로드되지만, 누락 시 방어)
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const submitBtn = document.getElementById('submitBtn');
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const msgEl = document.getElementById('message');

  if (!form || !toast || !submitBtn || !nameEl || !emailEl || !msgEl) {
    // 필수 요소가 없으면 조용히 종료(오류 방지)
    console.warn('필수 요소가 누락되었습니다.');
    return;
  }

  const errorEls = {
    name: document.querySelector('.error[data-error-for="name"]'),
    email: document.querySelector('.error[data-error-for="email"]'),
    message: document.querySelector('.error[data-error-for="message"]'),
  };

  function setError(el, msg) {
    const id = el.id;
    const holder = errorEls[id];
    if (holder) holder.textContent = msg || '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function clearAllErrors() {
    setError(nameEl, '');
    setError(emailEl, '');
    setError(msgEl, '');
  }

  function validate() {
    let ok = true;
    clearAllErrors();

    if (!nameEl.value.trim()) {
      setError(nameEl, '이름을 입력하세요.');
      ok = false;
    }

    const emailVal = emailEl.value.trim();
    if (!emailVal) {
      setError(emailEl, '이메일을 입력하세요.');
      ok = false;
    } else {
      // RFC 전체는 아님(현실적 패턴)
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!re.test(emailVal)) {
        setError(emailEl, '올바른 이메일 형식이 아닙니다.');
        ok = false;
      }
    }

    if (!msgEl.value.trim()) {
      setError(msgEl, '메시지를 입력하세요.');
      ok = false;
    }

    return ok;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    // 2.5초 후 자동 숨김
    window.setTimeout(() => {
      toast.classList.remove('show');
      // 안전하게 애니메이션 후 텍스트 제거
      window.setTimeout(() => { toast.textContent = ''; }, 300);
    }, 2500);
  }

  // 실시간 에러 해제
  [nameEl, emailEl, msgEl].forEach((el) => {
    el.addEventListener('input', () => setError(el, ''));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;

    try {
      // 서버 연동 지점 (fetch 교체 가능)
      await new Promise((r) => setTimeout(r, 300));

      form.reset();     // 입력값 초기화
      clearAllErrors(); // 에러 텍스트 초기화
      nameEl.focus();   // 접근성: 시작 필드로 포커스
      showToast('감사합니다. 메시지가 전송되었습니다.');
    } catch (err) {
      console.error(err);
      showToast('전송 중 문제가 발생했습니다. 잠시 후 다시 시도하세요.');
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
