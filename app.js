(() => {
  "use strict";
  const steps = [
    { name: "0 · Find Your WHY", anchor: "mission-0",
      text: "Du suchst wieder nach einem inneren Antrieb. Beginne damit, herauszufinden, was dir wirklich wichtig ist und welche Werte dich leiten.",
      question: "Wann habe ich mich zuletzt lebendig und ganz bei mir gefühlt – und was hat das so besonders gemacht?" },
    { name: "1 · Vision", anchor: "mission-1",
      text: "Dein Antrieb ist da, aber das Zielbild darf noch klarer werden. Entwickle eine Vision davon, wie sich dein Leben und deine Arbeit anfühlen sollen.",
      question: "Wie sieht ein ganz gewöhnlicher, richtig guter Tag in zwei Jahren aus?" },
    { name: "2 · Mission", anchor: "mission-2",
      text: "Du hast eine Vorstellung von deiner Zukunft. Jetzt geht es darum, daraus eine klare Aufgabe zu machen und festzulegen, welchen Schritt du zuerst gehst.",
      question: "Welche eine Aufgabe ist in diesem Kapitel am wichtigsten – und wem hilft sie?" },
    { name: "3 · Education", anchor: "mission-3",
      text: "Du kennst deine Richtung und möchtest gezielt dazulernen. Finde heraus, welche Fähigkeiten dir jetzt am meisten helfen und wie du sie direkt ausprobieren kannst.",
      question: "Was sind die drei Dinge, die ich als Nächstes lernen möchte – und von wem kann ich lernen?" }
  ];
  const questions = [
    { q: "Was beschäftigt dich im Moment am meisten?", a: [
      "Ich weiß nicht genau, was mich antreibt.",
      "Ich habe Motivation, aber kein klares Bild von meiner Zukunft.",
      "Ich habe viele Ideen und weiß nicht, womit ich anfangen soll.",
      "Ich weiß, was ich tun will, mir fehlen noch Wissen oder Fähigkeiten." ] },
    { q: "Welcher Satz passt gerade am ehesten zu dir?", a: [
      "Ich mache oft das, was andere von mir erwarten.",
      "Ich würde gern träumen, bleibe aber im Alltag hängen.",
      "Ich sehe mein Ziel, verliere mich aber in vielen Möglichkeiten.",
      "Ich bin bereit umzusetzen und möchte dabei sicherer werden." ] },
    { q: "Was würde dir in den nächsten Wochen am meisten helfen?", a: [
      "Meinen persönlichen Antrieb und meine Werte zu entdecken.",
      "Ein inspirierendes Bild von meinem Leben und meiner Arbeit.",
      "Ein klarer Fokus und konkrete nächste Schritte.",
      "Ein Lernplan mit Übungen, die ich direkt anwenden kann." ] },
    { q: "Welche Frage stellst du dir am häufigsten?", a: [
      "Warum mache ich das eigentlich?",
      "Wie möchte ich wirklich leben und arbeiten?",
      "Worauf sollte ich mich jetzt konzentrieren?",
      "Was muss ich lernen, um weiterzukommen?" ] }
  ];

  const app = document.getElementById("quiz-app");
  if (!app) return;
  const result = document.getElementById("quiz-result");
  const legend = document.getElementById("quiz-legend");
  const options = document.getElementById("quiz-options");
  const count = document.getElementById("quiz-count");
  const back = document.getElementById("quiz-back");
  const progress = document.getElementById("quiz-progress");
  const live = document.getElementById("quiz-live");
  let answers = [];
  let current = 0;

  function render(focus) {
    app.hidden = false;
    result.hidden = true;
    const q = questions[current];
    count.textContent = "Frage " + (current + 1) + " von " + questions.length;
    back.hidden = current === 0;
    progress.value = current;
    legend.textContent = q.q;
    options.replaceChildren();
    q.a.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option" + (answers[current] === i ? " selected" : "");
      b.setAttribute("aria-pressed", String(answers[current] === i));
      b.textContent = text;
      b.addEventListener("click", () => {
        answers[current] = i;
        if (current < questions.length - 1) {
          current += 1;
          render(true);
        } else {
          showResult();
        }
      });
      options.appendChild(b);
    });
    if (focus) legend.focus({ preventScroll: false });
  }

  function showResult() {
    const scores = [0, 0, 0, 0];
    answers.forEach(a => { scores[a] += 1; });
    // Bei Gleichstand empfehlen wir die frühere, grundlegendere Mission.
    let best = 0;
    scores.forEach((s, i) => { if (s > scores[best]) best = i; });
    const s = steps[best];
    app.hidden = true;
    result.hidden = false;
    document.getElementById("result-title").textContent = s.name;
    document.getElementById("result-text").textContent = s.text;
    document.getElementById("result-question").textContent = s.question;
    document.getElementById("result-link").href = "#" + s.anchor;
    const subject = "Erstgespräch Viva Coaching";
    const body = "Hallo Robin,\n\nich möchte ein Erstgespräch zum Viva Coaching anfragen. Mein Bedarfs-Check empfiehlt mir die Mission " + s.name + ".\n\nViele Grüße";
    document.getElementById("result-mail").href = "mailto:brandtrobin1007@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    live.textContent = "Dein empfohlener Einstieg: " + s.name;
    document.getElementById("result-title").focus({ preventScroll: false });
  }

  back.addEventListener("click", () => {
    if (current > 0) { current -= 1; render(true); }
  });
  document.getElementById("quiz-reset").addEventListener("click", () => {
    answers = []; current = 0; live.textContent = ""; render(true);
  });
  render(false);
})();
