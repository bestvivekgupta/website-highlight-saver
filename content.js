let popup = null;

document.addEventListener("mouseup", (e) => {

    setTimeout(() => {

        const selection = window.getSelection().toString().trim();

        if (!selection) {
            removePopup();
            return;
        }

        removePopup();

        popup = document.createElement("div");
        popup.id = "highlightPopup";

        popup.innerHTML = `
            <button id="saveHighlightBtn">Save Highlight?</button>
        `;

        document.body.appendChild(popup);

        popup.style.left = `${e.pageX}px`;
        popup.style.top = `${e.pageY + 10}px`;

        const saveBtn = document.getElementById("saveHighlightBtn");

        saveBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            chrome.storage.local.get(["highlights"], (result) => {

                const highlights = result.highlights || [];

                highlights.push({
                    text: selection,
                    url: window.location.href,
                    title: document.title,
                    date: new Date().toLocaleString()
                });

                chrome.storage.local.set({ highlights }, () => {

                    alert("Highlight Saved!");

                    removePopup();

                    window.getSelection().removeAllRanges();

                });

            });

        });

    }, 10);

});

function removePopup() {
    if (popup) {
        popup.remove();
        popup = null;
    }
}