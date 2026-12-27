for (const id of ["cardName", "cardGovernment"]) {
    const el = document.getElementById(id)
    el.contentEditable = true
    el.spellcheck = false
    el.addEventListener("focus", () => {
        if (el.textContent.trim() === "") {
            el.innerHTML = ""
        }
    })
    el.addEventListener("blur", () => {
        if (el.textContent.trim() === "") {
            el.innerHTML = ""
        }
    })
    el.addEventListener("input", () => {
        if (el.textContent === "" && el.querySelector("br, div")) {
            el.innerHTML = ""
        }
    })
    el.addEventListener("focus", () => {
        if (el.textContent.trim() === "") {
            el.innerHTML = ""
            const range = document.createRange()
            range.setStart(el, 0)
            range.collapse(true)
            const sel = window.getSelection()
            sel.removeAllRanges()
            sel.addRange(range)
        }
    })
}
const flag = document.getElementById("cardFlag")
const flagInput = document.createElement("input")
flagInput.type = "file"
flagInput.accept = "image/*,.svg"
flagInput.hidden = true
document.body.append(flagInput)
const POSITIONS = ["center", "start", "end"]
let posIndex = 0
let overflowAxis = "none"
function applyFlagPosition() {
    const mode = POSITIONS[posIndex]
    const value = mode === "center" ? "50%" : mode === "start" ? "0%" : "100%"

    if (overflowAxis === "x") {
        flag.style.backgroundPosition = `${value} 50%`
    } else if (overflowAxis === "y") {
        flag.style.backgroundPosition = `50% ${value}`
    } else {
        flag.style.backgroundPosition = "50% 50%"
    }
}
function detectOverflowAxis(url) {
    const img = new Image()
    img.onload = () => {
        const boxRatio = flag.clientWidth / flag.clientHeight
        const imgRatio = img.naturalWidth / img.naturalHeight
        if (Math.abs(imgRatio - boxRatio) < 0.001) {
            overflowAxis = "none"
        } else {
            overflowAxis = imgRatio > boxRatio ? "x" : "y"
        }
        posIndex = 0
        applyFlagPosition()
    }
    img.src = url
}
function uploadFlag(file) {
    if (!file || (!file.type.startsWith("image/") && !file.name.endsWith(".svg"))) return
    const url = URL.createObjectURL(file)
    const previous = flag.dataset.url
    flag.style.backgroundImage = `url("${url}")`
    flag.style.backgroundSize = "cover"
    flag.style.backgroundRepeat = "no-repeat"
    flag.dataset.url = url
    flag.dataset.hasFlag = "true"
    if (previous) URL.revokeObjectURL(previous)
    detectOverflowAxis(url)
}
flag.addEventListener("click", () => flagInput.click())
flagInput.addEventListener("change", () => {
    uploadFlag(flagInput.files[0])
    flagInput.value = ""
    flag.innerText = ""
})
flag.addEventListener("dragover", event => {
    event.preventDefault()
})
flag.addEventListener("drop", event => {
    event.preventDefault()
    uploadFlag(event.dataTransfer.files[0])
    flag.innerText = ""
})
flag.addEventListener("contextmenu", event => {
    if (flag.dataset.hasFlag !== "true") return
    event.preventDefault()
    posIndex = (posIndex + 1) % POSITIONS.length
    applyFlagPosition()
})
const conflictRows = document.querySelectorAll(".conflictBoxes")
conflictRows.forEach(row => {
    const boxes = row.querySelectorAll(".conflictBox")
    boxes.forEach(box => {
        box.addEventListener("click", function () {
            const alreadySelected = box.classList.contains("selected")
            boxes.forEach(item => item.classList.remove("selected"))
            if (!alreadySelected) {
                box.classList.add("selected")
            }
        })
    })
})
const MAX_POINTS = 15
const notice = document.getElementById("budgetNotice")
const rows = document.querySelectorAll(".budgetRow")
function getSpentPoints() {
    return document.querySelectorAll(".budgetBox.selected").length
}
function updateNotice() {
    const remaining = MAX_POINTS - getSpentPoints()
    const noun = remaining === 1 ? "square" : "squares"
    notice.textContent = `${remaining} ${noun} left to spend`
}
rows.forEach(row => {
    const boxes = [...row.querySelectorAll(".budgetBox")]
    boxes.forEach((box, index) => {
        box.addEventListener("click", () => {
            const clickedLevel = index + 1
            const currentLevel = boxes.filter(b => b.classList.contains("selected")).length
            const targetLevel = clickedLevel === currentLevel ? 0 : clickedLevel
            const otherRowsSpent = getSpentPoints() - currentLevel
            const availableForRow = MAX_POINTS - otherRowsSpent
            const finalLevel = Math.min(targetLevel, availableForRow)
            boxes.forEach((b, i) => {
                b.classList.toggle("selected", i < finalLevel)
            })
            updateNotice()
        })
    })
})
updateNotice()
const compassBoxes = document.querySelectorAll(".compassBox")
compassBoxes.forEach(box => {
    box.addEventListener("click", function () {
        const wasSelected = box.classList.contains("compassBoxSelected")
        compassBoxes.forEach(box => {
            box.classList.remove("compassBoxSelected")
        })
        if (!wasSelected) box.classList.add("compassBoxSelected")
    })
})