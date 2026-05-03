// ─── Estado Central ───────────────────────────────────────────────────────────

var interrompeFunc = true
var stopTimerTwo   = true
var veryTimerTwo   = true
var very           = true

var randomWan  = true
var randomTwo  = false
var randomTree = false

var sum        = 0
var valpts     = 0
var valptsErr  = 0
var valCountGer = 0

var valSkiped     = 2
var validSkipJump = true

var t1, t2
var twoInterval

// ─── Mensagens ────────────────────────────────────────────────────────────────

const certas  = ['Acertou', 'Você é um robõ?', 'Boa!', 'Isso ai', 'Ta indo bem', 'Continue assim', 'Bota na conta', '+ 1 pontin', 'Isso']
const erradas = ['Errooooou!!!', 'aff', 'c é ruim viu', 'Acertar é bom, né', 'Errou', 'errou', 'Minha vó faz melhor', 'ERROU', 'Vai estudar', 'Acerta nunk?', 'Pessimo', 'Horrivel']

// ─── Referências DOM ──────────────────────────────────────────────────────────

const initial   = document.querySelector('.initial')
const countArea = document.querySelector('.count-area')
const resFin    = document.querySelector('.results-final')
const container = document.querySelector('.container')

const timerText = document.querySelector('.timer')
const pts       = document.querySelector('.pts')
const ptsErr    = document.querySelector('.pts-err')

const btnJump = document.querySelector('.btn-jump')
const stopedd = document.querySelector('.stoped')

const contage = document.querySelector('.contage')
const number  = document.querySelector('.number')

const ptsError      = document.querySelector('.res-final-pts-error')
const countGerad    = document.querySelector('.res-final-count-gerada')
const resFinalHits  = document.querySelector('.res-final-hits')
const resFinalPts   = document.querySelector('.res-final-pts')
const resFinalTime  = document.querySelector('.res-final-time')

const inputRes         = document.querySelector('.input-res')
const respostAnimation = document.querySelector('.respost-animation')
const resAnimation     = document.querySelector('.res-animation')

// ─── Utilitários ──────────────────────────────────────────────────────────────

function rand(max) {
    return Math.floor(Math.random() * max)
}

function showResAnimation(text, duration = 1200) {
    resAnimation.innerText = text
    resAnimation.style.animation = 'none'
    void resAnimation.offsetWidth
    resAnimation.style.animation = `resAnim ${duration}ms linear`
}

function getTempoPorNivel() {
    if (randomTree) return 50
    if (randomTwo)  return 30
    return 20
}

// ─── Geração de Questões ──────────────────────────────────────────────────────

function gerar() {
    number.style.animation = 'none'
    void number.offsetWidth
    number.style.animation = 'shakeN .5s ease-in-out'

    if (randomWan) {
        console.log('Nivel 1')
        const a = rand(50), b = rand(50)
        number.innerText = `${a} + ${b}`
        sum = a + b
    }

    if (randomTwo) {
        console.log('Nivel 2')
        const a = rand(20), b = rand(20), c = rand(20)
        number.innerText = `${a} * ${b} - ${c}`
        sum = a * b - c
    }

    if (randomTree) {
        console.log('Nivel 3')
        const a = rand(30), b = rand(20), c = rand(10), d = rand(100)
        number.innerText = `${a} - ${b} + ${c} * ${d}`
        sum = a - b + c * d
    }

    initial.style.display   = 'none'
    countArea.style.display = 'block'

    if (very) {
        timer()
        very = false
    }

    if (veryTimerTwo) {
        timertwo()
        veryTimerTwo = false
    }
}

// ─── Níveis ───────────────────────────────────────────────────────────────────

function veryRandomCount() {
    if (valpts >= 15) {
        // Nível 3
        randomWan  = false
        randomTwo  = false
        randomTree = true

        valSkiped     = 5
        validSkipJump = valSkiped > 0

        showResAnimation(`${valSkiped} Chances`, 2000)
        console.log('Nivel 3 | Chances:', valSkiped)

    } else if (valpts >= 7) {
        // Nível 2
        randomWan  = false
        randomTwo  = true
        randomTree = false

        valSkiped     = 15
        validSkipJump = valSkiped > 0

        showResAnimation(`${valSkiped} Chances`, 2000)
        console.log('Nivel 2 | Chances:', valSkiped)

    } else {
        // Nível 1
        randomWan  = true
        randomTwo  = false
        randomTree = false

        valSkiped     = 2
        validSkipJump = true

        console.log('Nivel 1 | Chances:', valSkiped)
    }
}

// ─── Pular Questão ────────────────────────────────────────────────────────────

function funcJump() {
    // Parar o timer atual antes de reiniciar
    clearInterval(twoInterval)

    contage.style.opacity = 0
    btnJump.style.display = 'none'

    valSkiped--

    if (valSkiped === 0) {
        validSkipJump = false
        showResAnimation('Chances esgotadas', 2000)
    } else if (valSkiped === 1) {
        showResAnimation('1 Chance', 2000)
    } else {
        showResAnimation(`${valSkiped} Chances`, 2000)
    }

    gerar()

    // Reiniciar o timer da questão do zero
    t2 = getTempoPorNivel()
    twoInterval = setInterval(timerTwoTick, 1000)

    console.log('Chances restantes:', valSkiped)
}

// ─── Timer por Questão ────────────────────────────────────────────────────────

function timerTwoTick() {
    t2--

    if (validSkipJump) {
        if (t2 <= 10 && t2 > 5) {
            btnJump.style.display = 'block'
        } else {
            btnJump.style.display = 'none'
        }
    }

    if (t2 <= 10 && t2 > 0) {
        contage.innerText       = `${t2}`
        contage.style.opacity   = 1
        contage.style.animation = 'none'
        void contage.offsetWidth
        setTimeout(() => contage.style.animation = 'contageAniim .3s ease-in-out', 0)
    }

    if (t2 <= 0) {
        contage.style.opacity = 0
        btnJump.style.display = 'none'

        ptsErr.style.animation = 'none'
        void ptsErr.offsetWidth
        ptsErr.style.animation = 'scoreErrAnim 1s linear'

        gerar()
        scoreError()
        countGer()

        t2 = getTempoPorNivel()
    }

    console.log(t2)
}

function timertwo() {
    t2 = getTempoPorNivel()
    twoInterval = setInterval(timerTwoTick, 1000)
}

// ─── Timer Principal ──────────────────────────────────────────────────────────

function timer() {
    t1 = 0

    var counter = setInterval(function () {
        t1++
        timerText.innerText = t1 < 10 ? `Tempo: 0${t1}s` : `Tempo: ${t1}s`

        if (!interrompeFunc) {
            clearInterval(counter)
            console.log('counter interrompida')
        }
    }, 1000)
}

// ─── Placar ───────────────────────────────────────────────────────────────────

function countGer() {
    valCountGer++
    countGerad.innerText = `Contas geradas: ${valCountGer}`
}

function score() {
    valpts++
    pts.innerText = `Pontos: ${valpts}`
    pts.style.animation = 'none'
    void pts.offsetWidth
    pts.style.animation = 'scoreAnim 1s linear'
    console.log('Pontos:', valpts)
    veryRandomCount()
}

function scoreError() {
    valptsErr++
    ptsErr.innerText = `Erros: ${valptsErr}`
    ptsErr.style.animation = 'none'
    void ptsErr.offsetWidth
    ptsErr.style.animation = 'scoreErrAnim 1s linear'
}

// ─── Verificar Resposta ───────────────────────────────────────────────────────

function verify() {
    const valInput = inputRes.value.trim()

    if (valInput === '') {
        showResAnimation('Preencha o campo', 2000)
        inputRes.focus()
        return
    }

    respostAnimation.innerText = valInput

    if (Number(valInput) === sum) {
        respostAnimation.style.color     = 'green'
        respostAnimation.style.animation = 'none'
        void respostAnimation.offsetWidth
        setTimeout(() => respostAnimation.style.animation = 'respostAnim 3s linear', 0)

        btnJump.style.display = 'none'
        contage.style.opacity = 0
        inputRes.value = ''

        score()
        gerar()
        countGer()

        t2 = getTempoPorNivel()

        const msg = certas[rand(certas.length)]
        showResAnimation(msg, 1200)

    } else {
        respostAnimation.style.color     = 'red'
        respostAnimation.style.animation = 'none'
        void respostAnimation.offsetWidth
        setTimeout(() => respostAnimation.style.animation = 'respostAnim 3s linear', 0)

        inputRes.value = ''
        scoreError()
        countGer()

        const msg = erradas[rand(erradas.length)]
        showResAnimation(msg, 1200)
    }

    inputRes.focus()
}

// ─── Finalizar Jogo ───────────────────────────────────────────────────────────

function stoped() {
    if (valpts < 1) {
        showResAnimation('Acerte pelo menos uma questão', 2000)
        return
    }

    clearInterval(twoInterval)
    interrompeFunc = false

    console.log('Acertou', valpts, 'pontos em', t1, 'segundos')

    resFinalPts.innerText  = `Acertou: ${valpts}`
    ptsError.innerText     = `Errou: ${valptsErr}`
    resFinalTime.innerText = `Tempo gasto: ${t1} segundos`

    const media = valCountGer > 0 ? Math.round(valpts * 100 / valCountGer) : 0
    resFinalHits.innerText = `Media de acerto: ${media}%`

    container.style.display = 'none'
    resFin.style.display    = 'flex'
}

// ─── Event Listeners ──────────────────────────────────────────────────────────

inputRes.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verify()
})
