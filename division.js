const stages = [
  { digits: 3, divisorDigits: 2, target: 2 },
  { digits: 4, divisorDigits: 2, target: 3 },
  { digits: 5, divisorDigits: 3, target: 3 },
  { digits: 6, divisorDigits: 3, target: 2 }
]
const form = document.getElementById("division-form")
const quotientInput = document.getElementById("quotient")
const remainderInput = document.getElementById("remainder")
const result = document.getElementById("division-result")
const next = document.getElementById("division-next")
let stageIndex = 0
let stageCorrect = 0
let totalCorrect = 0
let attempts = 0
let dividend, divisor
let answered = false
let complete = false

function randomDigits(digits) {
  const minimum = 10 ** (digits - 1)
  return minimum + Math.floor(Math.random() * minimum * 9)
}

function showQuestion(focus = false) {
  const stage = stages[stageIndex]
  dividend = randomDigits(stage.digits)
  divisor = randomDigits(stage.divisorDigits)
  document.getElementById("division-question").textContent = `${dividend} ÷ ${divisor}`
  document.getElementById("progress").textContent = `${stage.digits}桁 ÷ ${stage.divisorDigits}桁：${stageCorrect}/${stage.target}問正解（全体 ${totalCorrect}/10問）`
  for (const input of [quotientInput, remainderInput]) {
    input.value = ""
    input.readOnly = false
  }
  answered = false
  form.hidden = false
  next.hidden = true
  result.textContent = ""
  if (focus) quotientInput.focus({ preventScroll: true })
}

function parseAnswer(input) {
  const value = input.value.trim().replace(/[０-９]/g, char => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
  return /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null
}

form.addEventListener("submit", event => {
  event.preventDefault()
  if (answered || complete) return
  const quotient = parseAnswer(quotientInput)
  const remainder = parseAnswer(remainderInput)
  if (quotient === null || remainder === null) {
    result.textContent = "商と余りを0以上の整数で入力してください。"
    return
  }
  answered = true
  attempts++
  const correctQuotient = Math.floor(dividend / divisor)
  const correctRemainder = dividend % divisor
  const correct = quotient === correctQuotient && remainder === correctRemainder
  if (correct) { stageCorrect++; totalCorrect++ }
  quotientInput.readOnly = true
  remainderInput.readOnly = true
  form.hidden = true
  result.textContent = `${correct ? "正解！" : "不正解。"} 商：${correctQuotient}、余り：${correctRemainder}`
  const stage = stages[stageIndex]
  document.getElementById("progress").textContent = `${stage.digits}桁 ÷ ${stage.divisorDigits}桁：${stageCorrect}/${stage.target}問正解（全体 ${totalCorrect}/10問）`
  if (stageCorrect === stage.target) {
    if (stageIndex === stages.length - 1) {
      complete = true
      document.getElementById("division-summary").textContent = `終了！${attempts}問に回答し、10問正解しました。`
    } else {
      stageIndex++
      stageCorrect = 0
    }
  }
  next.textContent = complete ? "もう一度始める" : "次の問題へ"
  next.hidden = false
  next.focus({ preventScroll: true })
})

next.addEventListener("click", () => {
  if (complete) {
    stageIndex = stageCorrect = totalCorrect = attempts = 0
    complete = false
    document.getElementById("division-summary").textContent = ""
  }
  showQuestion(true)
})
showQuestion()
