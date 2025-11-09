document.getElementById("diagnosisForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const answers = Array.from(document.querySelectorAll("input[type=radio]:checked")).map(a => a.value);
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => counts[a]++);
  const maxType = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const types = {
    A: "演出型",
    B: "空間支配型",
    C: "身体表現型",
    D: "思想象徴型"
  };
  const messages = {
    A: "あなたは演出型。視線と構成で空間を支配する思想の持ち主です。",
    B: "あなたは空間支配型。空間そのものを思想で動かす力があります。",
    C: "あなたは身体表現型。身体で思想を語る表現者です。",
    D: "あなたは思想象徴型。存在そのものが思想の象徴です。"
  };
  document.getElementById("result").innerHTML = `
    <p>${messages[maxType]}</p>
    <p><a href="https://example.com/your-template">おすすめテンプレはこちら</a></p>
  `;
});