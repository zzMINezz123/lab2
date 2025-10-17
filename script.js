// Допоміжний код 
document.querySelectorAll(".sector-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sector-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".task").forEach(sec => sec.classList.add("hidden"));
    let target = btn.getAttribute("data-target");
    document.getElementById(target).classList.remove("hidden");
  });
});

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("task1").classList.remove("hidden");
});


// таск1
function checkMapping() {
  let X = document.getElementById("setX1").value.split(",").map(x => parseFloat(x.trim())).filter(x => !isNaN(x));

  if (X.length === 0) {
    document.getElementById("result1").textContent = "⚠️ Введіть хоча б один елемент множини X.";
    return;
  }

  
  let Y = X.map(x => x ** 2 - 3 * x + 2);
  let pairs = X.map((x, i) => `(${x}, ${Y[i]})`);

 
  let isValid = true;

  let output = "f(x) = x² - 3x + 2<br><br>" +
               pairs.join("<br>") +
               `<br><br>Множина Y = {${[...new Set(Y)].join(", ")}}<br>` +
               (isValid ? "✅ Це коректне відображення." : "❌ Це не відображення.");

  document.getElementById("result1").innerHTML = output;
}


// таск2
function checkProperties() {
  let X = document.getElementById("setX2").value.split(",").map(x => parseFloat(x.trim())).filter(x => !isNaN(x));

  if (X.length === 0) {
    document.getElementById("result2").textContent = "⚠️ Введіть хоча б один елемент множини X.";
    return;
  }

  
  let Y = X.map(x => x ** 2 - 3 * x + 2);

  
  let pairs = X.map((x, i) => ({ x, y: Y[i] }));

  
  let injective = new Set(Y).size === Y.length;


  let minY = Math.min(...Y), maxY = Math.max(...Y);
  let rangeY = [];
  for (let i = minY; i <= maxY; i++) rangeY.push(i);
  let surjective = rangeY.every(val => Y.includes(val));

  let bijective = injective && surjective;

  // висновок
  let result = `f(x) = x² - 3x + 2<br><br>`;
  result += pairs.map(p => `(${p.x} → ${p.y})`).join("<br>");
  result += `<br><br>Множина образів Y = {${[...new Set(Y)].join(", ")}}<br>`;

  if (bijective) result += "✅ Відображення є бієктивним.";
  else if (injective) result += "✅ Відображення є ін’єктивним.";
  else if (surjective) result += "✅ Відображення є сюр’єктивним.";
  else result += "❌ Відображення не є ні ін’єктивним, ні сюр’єктивним.";

  document.getElementById("result2").innerHTML = result;
}
