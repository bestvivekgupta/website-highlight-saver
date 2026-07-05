const highlightList = document.getElementById("highlightList");

function loadHighlights() {

    chrome.storage.local.get(["highlights"], (result) => {

        const highlights = result.highlights || [];

        highlightList.innerHTML = "";

        if (highlights.length === 0) {
            highlightList.innerHTML = "<p>No highlights found.</p>";
            return;
        }

        highlights.forEach((item, index) => {

            const div = document.createElement("div");

            div.style.border = "1px solid #ddd";
            div.style.padding = "10px";
            div.style.marginBottom = "10px";
            div.style.borderRadius = "8px";
            div.style.background = "#fafafa";

            div.innerHTML = `
                <strong>${item.title}</strong><br>
                <small>${item.date}</small>

                <p style="margin:10px 0;">
                    ${item.text.length > 150
                        ? item.text.substring(0,150) + "..."
                        : item.text}
                </p>

                <button class="deleteBtn" data-index="${index}">
                    Delete
                </button>
            `;

            highlightList.appendChild(div);

        });

        document.querySelectorAll(".deleteBtn").forEach(btn => {

            btn.addEventListener("click", function () {

                if (!confirm("Delete this highlight?")) return;

                const index = this.dataset.index;

                highlights.splice(index, 1);

                chrome.storage.local.set({ highlights }, () => {
                    loadHighlights();
                });

            });

        });

    });

}

loadHighlights();