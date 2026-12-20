/* 재방문 횟수 집계 (GoatCounter 이벤트)
   GoatCounter는 개인·세션을 따로 보여 주지 않으므로, 이 브라우저에 저장한 방문 횟수를
   "N번째 방문" 이벤트로 보냅니다. 대시보드의 이벤트 목록에서 visit-1, visit-2 … 건수로 확인합니다.
   - 세션 기준: 마지막 방문 후 30분이 지나면 새 방문으로 셉니다. 같은 사이트의 모든 페이지가 같은 값을 씁니다.
   - 저장 위치: 이 브라우저의 localStorage 에 횟수와 마지막 시각만 저장합니다(개인 식별 정보 없음).
   - 브라우저·기기가 바뀌거나 저장소를 지우면 1번째 방문으로 다시 셉니다. */
(function () {
  var KEY = "pf_visit", GAP = 30 * 60 * 1000, now = Date.now(), st = { n: 0, t: 0 }, fresh = false;
  try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) {}
  if (!st.n || now - st.t > GAP) { st.n = (st.n || 0) + 1; fresh = true; }
  st.t = now;
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { return; }
  if (!fresh) return; // 같은 방문 안에서 다른 페이지를 열 때는 다시 보내지 않습니다.
  var n = st.n, label = n >= 5 ? "5plus" : String(n);
  var tries = 0;
  (function send() {
    var gc = window.goatcounter;
    if (gc && typeof gc.count === "function") {
      gc.count({ path: "visit-" + label, title: (n >= 5 ? "5번째 이상" : n + "번째") + " 방문", event: true });
    } else if (++tries < 40) {
      setTimeout(send, 250);
    }
  })();
})();
