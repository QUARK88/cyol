import { domToPng } from "https://esm.sh/modern-screenshot"
const exportBtn = document.getElementById("export")
const card = document.getElementById("card")
exportBtn.addEventListener("click", async () => {
    const rawName = document.getElementById("cardName")?.textContent?.trim() || "Create Your Own Larp"
    const safeName = rawName.toLowerCase().replace(/[^a-z0-9-_]+/gi, "-") || "Create Your Own Larp"
    exportBtn.disabled = true
    try {
        const dataUrl = await domToPng(card, { scale: 2, })
        const link = document.createElement("a")
        link.href = dataUrl
        link.download = `${safeName}.png`
        document.body.append(link)
        link.click()
        link.remove()
    } finally {
        exportBtn.disabled = false
    }
})