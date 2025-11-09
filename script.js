document.getElementById("diagnosisForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const answers = [];
  for (let i = 1; i <= 10; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected) answers.push(selected.value);
  }

  if (answers.length < 10) {
    document.getElementById("result").innerHTML = "<p class='error'>すべての質問に答えてください。</p>";
    return;
  }

  const counts = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(val => counts[val]++);

  const maxType = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

  const resultMessages = {
    A: "🎭 あなたは演出型AV女優思想タイプ。物語と演技で空間を支配する戦略家。",
    B: "🏛️ あなたは空間支配型AV女優思想タイプ。構造と配置で魅せる設計者。",
    C: "💃 あなたは身体表現型AV女優思想タイプ。肉体で語る芸術家。",
    D: "🧠 あなたは思想象徴型AV女優思想タイプ。存在そのものが作品となる哲学者。"
  };

  document.getElementById("result").innerHTML = `
    <div class="result-box">
      <h3>診断結果</h3>
      <p>${resultMessages[maxType]}</p>
    </div>
  `;
});
