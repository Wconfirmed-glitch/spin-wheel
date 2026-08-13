/* =========================================================
   ULTRA WHEEL
   Ultimate Wheel Randomizer
========================================================= */


/* =========================
   ELEMENTS
========================= */

const canvas =
    document.getElementById("wheelCanvas");

const ctx =
    canvas.getContext("2d");

const spinBtn =
    document.getElementById("spinBtn");

const entryInput =
    document.getElementById("entryInput");

const addEntryBtn =
    document.getElementById("addEntryBtn");

const entriesList =
    document.getElementById("entriesList");

const entryCount =
    document.getElementById("entryCount");

const statEntries =
    document.getElementById("statEntries");

const spinCount =
    document.getElementById("spinCount");

const lastWinner =
    document.getElementById("lastWinner");

const historyList =
    document.getElementById("historyList");

const winnerModal =
    document.getElementById("winnerModal");

const winnerText =
    document.getElementById("winnerText");

const toast =
    document.getElementById("toast");


/* =========================
   STATE
========================= */

let entries = [
    {
        text: "Option 1",
        weight: 1
    },
    {
        text: "Option 2",
        weight: 1
    },
    {
        text: "Option 3",
        weight: 1
    },
    {
        text: "Option 4",
        weight: 1
    },
    {
        text: "Option 5",
        weight: 1
    },
    {
        text: "Option 6",
        weight: 1
    }
];


let colors = [
    "#ff1744",
    "#7c4dff",
    "#2979ff",
    "#00bcd4",
    "#00c853",
    "#ffea00",
    "#ff9100",
    "#f50057"
];


let rotation = 0;

let spinning = false;

let totalSpins = 0;

let history = [];

let statistics = {};


/* =========================
   LOADING
========================= */

window.addEventListener("load", () => {

    let progress = 0;

    const interval =
        setInterval(() => {

            progress +=
                Math.random() * 18;

            if (progress >= 100) {

                progress = 100;

                clearInterval(interval);

                setTimeout(() => {

                    document
                        .getElementById("loadingScreen")
                        .classList
                        .add("loaded");

                }, 400);
            }

            document
                .getElementById("loadingProgress")
                .style.width =
                `${progress}%`;

            document
                .getElementById("loadingText")
                .textContent =
                progress < 35
                    ? "Loading wheel engine..."
                    : progress < 70
                        ? "Preparing animations..."
                        : "Almost ready...";

        }, 180);

});


/* =========================
   DRAW WHEEL
========================= */

function drawWheel() {

    const size =
        canvas.width;

    const center =
        size / 2;

    const radius =
        size / 2 - 12;

    ctx.clearRect(
        0,
        0,
        size,
        size
    );


    /* OUTER GLOW */

    ctx.save();

    ctx.shadowBlur = 35;

    ctx.shadowColor =
        "rgba(255,23,68,.35)";


    ctx.beginPath();

    ctx.arc(
        center,
        center,
        radius,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle =
        "#ffffff";

    ctx.lineWidth = 5;

    ctx.stroke();

    ctx.restore();


    if (!entries.length) {

        ctx.beginPath();

        ctx.arc(
            center,
            center,
            radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            "#222";

        ctx.fill();

        ctx.fillStyle =
            "#777";

        ctx.font =
            "bold 25px Arial";

        ctx.textAlign =
            "center";

        ctx.textBaseline =
            "middle";

        ctx.fillText(
            "ADD ENTRIES",
            center,
            center
        );

        return;
    }


    const totalWeight =
        entries.reduce(
            (sum, item) =>
                sum + Number(item.weight || 1),
            0
        );


    let currentAngle =
        rotation;


    entries.forEach(
        (entry, index) => {

            const slice =
                (Number(entry.weight || 1) /
                    totalWeight) *
                Math.PI * 2;


            /* SLICE */

            ctx.beginPath();

            ctx.moveTo(
                center,
                center
            );

            ctx.arc(
                center,
                center,
                radius,
                currentAngle,
                currentAngle + slice
            );

            ctx.closePath();


            const color =
                colors[
                    index % colors.length
                ];


            ctx.fillStyle =
                color;

            ctx.fill();


            /* BORDER */

            ctx.strokeStyle =
                "rgba(255,255,255,.35)";

            ctx.lineWidth = 2;

            ctx.stroke();


            /* TEXT */

            const middle =
                currentAngle +
                slice / 2;


            ctx.save();

            ctx.translate(
                center,
                center
            );

            ctx.rotate(middle);


            ctx.textAlign =
                "right";

            ctx.textBaseline =
                "middle";


            let fontSize =
                Math.max(
                    11,
                    Math.min(
                        22,
                        400 /
                        entries.length
                    )
                );


            ctx.font =
                `900 ${fontSize}px Arial`;


            ctx.fillStyle =
                "#ffffff";


            ctx.shadowColor =
                "rgba(0,0,0,.6)";

            ctx.shadowBlur = 4;


            let text =
                entry.text;


            if (text.length > 25) {

                text =
                    text.substring(
                        0,
                        22
                    ) + "...";
            }


            ctx.fillText(
                text,
                radius - 25,
                0
            );


            ctx.restore();


            currentAngle += slice;

        }
    );


    /* CENTER */

    ctx.beginPath();

    ctx.arc(
        center,
        center,
        70,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
        "#101116";

    ctx.fill();

    ctx.strokeStyle =
        "rgba(255,255,255,.15)";

    ctx.lineWidth = 4;

    ctx.stroke();

}


/* =========================
   RENDER ENTRIES
========================= */

function renderEntries() {

    entriesList.innerHTML = "";


    entries.forEach(
        (entry, index) => {

            const element =
                document.createElement("div");

            element.className =
                "entry";


            const color =
                document.createElement("div");

            color.className =
                "entry-color";

            color.style.background =
                colors[
                    index % colors.length
                ];


            const text =
                document.createElement("div");

            text.className =
                "entry-text";

            text.textContent =
                entry.text;


            const weight =
                document.createElement("input");

            weight.type =
                "number";

            weight.min = "0.1";

            weight.step = "0.1";

            weight.value =
                entry.weight;

            weight.className =
                "entry-weight";


            weight.addEventListener(
                "change",
                () => {

                    entry.weight =
                        Math.max(
                            0.1,
                            Number(weight.value)
                        );

                    drawWheel();

                    saveLocal();

                }
            );


            const remove =
                document.createElement("button");

            remove.textContent =
                "×";

            remove.addEventListener(
                "click",
                () => {

                    entries.splice(
                        index,
                        1
                    );

                    renderEntries();

                    drawWheel();

                    saveLocal();

                }
            );


            element.appendChild(color);

            element.appendChild(text);

            element.appendChild(weight);

            element.appendChild(remove);

            entriesList.appendChild(element);

        }
    );


    entryCount.textContent =
        entries.length;

    statEntries.textContent =
        entries.length;

}


/* =========================
   ADD ENTRY
========================= */

function addEntry() {

    const value =
        entryInput.value.trim();


    if (!value)
        return;


    entries.push({
        text: value,
        weight: 1
    });


    entryInput.value = "";


    renderEntries();

    drawWheel();

    saveLocal();

    showToast(
        `"${value}" added`
    );

}


addEntryBtn
    .addEventListener(
        "click",
        addEntry
    );


entryInput
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                addEntry();

            }

        }
    );


/* =========================
   WEIGHTED RANDOM
========================= */

function weightedRandom() {

    const total =
        entries.reduce(
            (sum, item) =>
                sum +
                Number(item.weight || 1),
            0
        );


    let random =
        Math.random() * total;


    for (
        let i = 0;
        i < entries.length;
        i++
    ) {

        random -=
            Number(
                entries[i].weight || 1
            );


        if (random <= 0)
            return i;

    }


    return entries.length - 1;

}


/* =========================
   SPIN
========================= */

function spin() {

    if (spinning)
        return;


    if (entries.length < 2) {

        showToast(
            "Add at least 2 entries!"
        );

        return;

    }


    spinning = true;

    spinBtn.disabled = true;


    const winnerIndex =
        weightedRandom();


    const duration =
        Number(
            document.getElementById(
                "spinDuration"
            ).value
        ) * 1000;


    const extraSpins =
        6 +
        Math.floor(
            Math.random() * 5
        );


    const totalWeight =
        entries.reduce(
            (sum, item) =>
                sum +
                Number(item.weight || 1),
            0
        );


    let angleBefore =
        0;


    for (
        let i = 0;
        i < winnerIndex;
        i++
    ) {

        angleBefore +=
            (
                Number(
                    entries[i].weight || 1
                ) /
                totalWeight
            ) *
            Math.PI * 2;

    }


    const winnerSlice =
        (
            Number(
                entries[winnerIndex].weight || 1
            ) /
            totalWeight
        ) *
        Math.PI * 2;


    const targetAngle =
        -(
            angleBefore +
            winnerSlice / 2
        ) -
        Math.PI / 2;


    const finalRotation =
        rotation +
        extraSpins *
        Math.PI * 2 +
        normalizeAngle(
            targetAngle -
            rotation
        );


    const start =
        rotation;


    const startTime =
        performance.now();


    function animate(time) {

        const elapsed =
            time - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        /* ELASTIC EASING */

        const eased =
            1 -
            Math.pow(
                1 - progress,
                4
            );


        rotation =
            start +
            (
                finalRotation -
                start
            ) *
            eased;


        drawWheel();


        if (
            progress < 1
        ) {

            requestAnimationFrame(
                animate
            );

        } else {

            rotation =
                finalRotation;

            drawWheel();

            finishSpin(
                winnerIndex
            );

        }

    }


    requestAnimationFrame(
        animate
    );

}


/* =========================
   NORMALIZE ANGLE
========================= */

function normalizeAngle(angle) {

    const twoPi =
        Math.PI * 2;

    return (
        (
            angle %
            twoPi
        ) +
        twoPi
    ) % twoPi;

}


/* =========================
   FINISH SPIN
========================= */

function finishSpin(index) {

    spinning = false;

    spinBtn.disabled = false;


    const winner =
        entries[index].text;


    totalSpins++;


    statistics[winner] =
        (
            statistics[winner] || 0
        ) + 1;


    history.unshift({
        winner,
        time:
            new Date()
                .toLocaleTimeString()
    });


    if (
        history.length > 50
    ) {

        history.pop();

    }


    lastWinner.textContent =
        winner;

    spinCount.textContent =
        totalSpins;


    document.getElementById(
        "totalSpins"
    ).textContent =
        totalSpins;


    updateStatistics();

    renderHistory();

    saveLocal();


    if (
        document.getElementById(
            "confettiToggle"
        ).checked
    ) {

        createConfetti();

    }


    document.body.classList
        .add("shake");


    setTimeout(
        () =>
            document.body.classList
                .remove("shake"),
        500
    );


    if (
        document.getElementById(
            "removeWinnerToggle"
        ).checked
    ) {

        entries.splice(
            index,
            1
        );

        renderEntries();

        drawWheel();

    }


    if (
        document.getElementById(
            "popupToggle"
        ).checked
    ) {

        setTimeout(
            () => {

                winnerText.textContent =
                    winner;

                winnerModal.classList
                    .remove("hidden");

            },
            350
        );

    } else {

        showToast(
            `🎉 Winner: ${winner}`
        );

    }

}


/* =========================
   HISTORY
========================= */

function renderHistory() {

    historyList.innerHTML = "";


    history
        .slice(0, 20)
        .forEach(
            item => {

                const div =
                    document.createElement(
                        "div"
                    );

                div.className =
                    "history-item";


                div.innerHTML = `
                    <strong>
                        ${escapeHTML(
                            item.winner
                        )}
                    </strong>

                    <span>
                        ${item.time}
                    </span>
                `;


                historyList.appendChild(
                    div
                );

            }
        );

}


/* =========================
   STATISTICS
========================= */

function updateStatistics() {

    const winners =
        Object.keys(
            statistics
        );


    document.getElementById(
        "uniqueWinners"
    ).textContent =
        winners.length;


    let most =
        "—";


    if (
        winners.length
    ) {

        most =
            winners.sort(
                (
                    a,
                    b
                ) =>
                    statistics[b] -
                    statistics[a]
            )[0];

    }


    document.getElementById(
        "mostSelected"
    ).textContent =
        most;

}


/* =========================
   SHUFFLE
========================= */

document.getElementById(
    "shuffleBtn"
)
.addEventListener(
    "click",
    () => {

        for (
            let i =
                entries.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() *
                    (i + 1)
                );


            [
                entries[i],
                entries[j]
            ] =
            [
                entries[j],
                entries[i]
            ];

        }


        renderEntries();

        drawWheel();

        saveLocal();

        showToast(
            "🔀 Wheel shuffled!"
        );

    }
);


/* =========================
   CLEAR
========================= */

document.getElementById(
    "clearBtn"
)
.addEventListener(
    "click",
    () => {

        if (
            !confirm(
                "Clear all wheel entries?"
            )
        )
            return;


        entries = [];

        renderEntries();

        drawWheel();

        saveLocal();

    }
);


/* =========================
   PRESETS
========================= */

document.querySelectorAll(
    "[data-preset]"
)
.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const preset =
                    button.dataset.preset;


                if (
                    preset ===
                    "yesno"
                ) {

                    entries = [
                        {
                            text: "YES",
                            weight: 1
                        },
                        {
                            text: "NO",
                            weight: 1
                        }
                    ];

                }


                if (
                    preset ===
                    "numbers"
                ) {

                    entries =
                        Array
                            .from(
                                {
                                    length: 10
                                },
                                (
                                    _,
                                    i
                                ) => ({
                                    text:
                                        String(
                                            i + 1
                                        ),
                                    weight: 1
                                })
                            );

                }


                if (
                    preset ===
                    "colors"
                ) {

                    entries = [
                        "Red",
                        "Blue",
                        "Green",
                        "Yellow",
                        "Purple",
                        "Orange",
                        "Pink",
                        "Cyan"
                    ]
                    .map(
                        text => ({
                            text,
                            weight: 1
                        })
                    );

                }


                if (
                    preset ===
                    "games"
                ) {

                    entries = [
                        "Minecraft",
                        "Roblox",
                        "Fortnite",
                        "Valorant",
                        "GTA",
                        "Terraria",
                        "Blox Fruits",
                        "Rivals"
                    ]
                    .map(
                        text => ({
                            text,
                            weight: 1
                        })
                    );

                }


                renderEntries();

                drawWheel();

                saveLocal();

                showToast(
                    `${preset} preset loaded`
                );

            }
        );

    }
);


/* =========================
   WINNER MODAL
========================= */

document.getElementById(
    "closeWinnerBtn"
)
.addEventListener(
    "click",
    () => {

        winnerModal.classList
            .add("hidden");

    }
);


document.getElementById(
    "spinAgainBtn"
)
.addEventListener(
    "click",
    () => {

        winnerModal.classList
            .add("hidden");

        setTimeout(
            spin,
            250
        );

    }
);


/* =========================
   SETTINGS
========================= */

const settingsModal =
    document.getElementById(
        "settingsModal"
    );


document.getElementById(
    "settingsBtn"
)
.addEventListener(
    "click",
    () => {

        settingsModal.classList
            .remove("hidden");

    }
);


document.getElementById(
    "closeSettings"
)
.addEventListener(
    "click",
    () => {

        settingsModal.classList
            .add("hidden");

    }
);


/* =========================
   WHEEL SIZE
========================= */

document.getElementById(
    "wheelSize"
)
.addEventListener(
    "input",
    event => {

        const size =
            Number(
                event.target.value
            );

        canvas.width =
            size;

        canvas.height =
            size;

        drawWheel();

    }
);


/* =========================
   DURATION
========================= */

document.getElementById(
    "spinDuration"
)
.addEventListener(
    "input",
    event => {

        document.getElementById(
            "durationValue"
        ).textContent =
            event.target.value;

    }
);


/* =========================
   WHEEL STYLE
========================= */

document.getElementById(
    "wheelStyle"
)
.addEventListener(
    "change",
    event => {

        const style =
            event.target.value;


        if (
            style === "neon"
        ) {

            document.body.style
                .setProperty(
                    "--accent",
                    "#00f7ff"
                );

            document.body.style
                .setProperty(
                    "--accent2",
                    "#ff00ff"
                );

        }


        else if (
            style === "gradient"
        ) {

            document.body.style
                .setProperty(
                    "--accent",
                    "#ff6b00"
                );

            document.body.style
                .setProperty(
                    "--accent2",
                    "#ff006e"
                );

        }


        else {

            document.body.style
                .setProperty(
                    "--accent",
                    "#ff1744"
                );

            document.body.style
                .setProperty(
                    "--accent2",
                    "#7c4dff"
                );

        }

    }
);


/* =========================
   THEME
========================= */

document.getElementById(
    "themeBtn"
)
.addEventListener(
    "click",
    () => {

        const current =
            document.body.dataset.theme;


        if (
            current === "light"
        ) {

            document.body
                .removeAttribute(
                    "data-theme"
                );

            document.getElementById(
                "themeBtn"
            ).textContent =
                "🌙";

        } else {

            document.body.dataset
                .theme =
                "light";

            document.getElementById(
                "themeBtn"
            ).textContent =
                "☀️";

        }

    }
);


/* =========================
   FULLSCREEN
========================= */

document.getElementById(
    "fullscreenBtn"
)
.addEventListener(
    "click",
    async () => {

        try {

            if (
                !document.fullscreenElement
            ) {

                await document
                    .documentElement
                    .requestFullscreen();

            } else {

                await document
                    .exitFullscreen();

            }

        } catch {}

    }
);


/* =========================
   HISTORY CLEAR
========================= */

document.getElementById(
    "clearHistoryBtn"
)
.addEventListener(
    "click",
    () => {

        history = [];

        renderHistory();

        showToast(
            "History cleared"
        );

    }
);


/* =========================
   SAVE LOCAL
========================= */

function saveLocal() {

    localStorage.setItem(
        "ultraWheel",
        JSON.stringify({
            entries,
            history,
            statistics,
            totalSpins
        })
    );

}


/* =========================
   LOAD LOCAL
========================= */

function loadLocal() {

    try {

        const data =
            JSON.parse(
                localStorage.getItem(
                    "ultraWheel"
                )
            );


        if (!data)
            return;


        entries =
            data.entries || entries;

        history =
            data.history || [];

        statistics =
            data.statistics || {};

        totalSpins =
            data.totalSpins || 0;


        renderEntries();

        renderHistory();

        updateStatistics();


        spinCount.textContent =
            totalSpins;

        document.getElementById(
            "totalSpins"
        ).textContent =
            totalSpins;


    } catch {

        console.log(
            "Could not load save."
        );

    }

}


/* =========================
   EXPORT
========================= */

document.getElementById(
    "exportBtn"
)
.addEventListener(
    "click",
    () => {

        const data =
            JSON.stringify(
                {
                    entries,
                    history,
                    statistics,
                    totalSpins
                },
                null,
                2
            );


        const blob =
            new Blob(
                [data],
                {
                    type:
                        "application/json"
                }
            );


        const url =
            URL.createObjectURL(
                blob
            );


        const a =
            document.createElement(
                "a"
            );

        a.href = url;

        a.download =
            "ultra-wheel.json";

        a.click();


        URL.revokeObjectURL(
            url
        );

        showToast(
            "📤 Wheel exported!"
        );

    }
);


/* =========================
   IMPORT
========================= */

document.getElementById(
    "importBtn"
)
.addEventListener(
    "click",
    () => {

        document.getElementById(
            "importFile"
        ).click();

    }
);


document.getElementById(
    "importFile"
)
.addEventListener(
    "change",
    event => {

        const file =
            event.target.files[0];


        if (!file)
            return;


        const reader =
            new FileReader();


        reader.onload =
            () => {

                try {

                    const data =
                        JSON.parse(
                            reader.result
                        );


                    entries =
                        data.entries || [];

                    history =
                        data.history || [];

                    statistics =
                        data.statistics || {};

                    totalSpins =
                        data.totalSpins || 0;


                    renderEntries();

                    renderHistory();

                    updateStatistics();

                    drawWheel();

                    saveLocal();


                    showToast(
                        "📥 Wheel imported!"
                    );


                } catch {

                    showToast(
                        "Invalid wheel file!"
                    );

                }

            };


        reader.readAsText(
            file
        );

    }
);


/* =========================
   SAVE PRESET
========================= */

document.getElementById(
    "saveBtn"
)
.addEventListener(
    "click",
    () => {

        saveLocal();

        showToast(
            "💾 Preset saved!"
        );

    }
);


/* =========================
   RESET
========================= */

document.getElementById(
    "resetSettings"
)
.addEventListener(
    "click",
    () => {

        if (
            !confirm(
                "Reset everything?"
            )
        )
            return;


        localStorage.removeItem(
            "ultraWheel"
        );


        location.reload();

    }
);


/* =========================
   TOAST
========================= */

let toastTimeout;

function showToast(message) {

    toast.textContent =
        message;

    toast.classList
        .add("show");


    clearTimeout(
        toastTimeout
    );


    toastTimeout =
        setTimeout(
            () => {

                toast.classList
                    .remove("show");

            },
            2500
        );

}


/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const amount = 120;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );


        particle.style.position =
            "fixed";

        particle.style.width =
            `${Math.random() * 8 + 4}px`;

        particle.style.height =
            `${Math.random() * 12 + 5}px`;

        particle.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        particle.style.left =
            `${Math.random() * 100}vw`;

        particle.style.top =
            "-20px";

        particle.style.zIndex =
            "5000";

        particle.style.borderRadius =
            "3px";


        document.body.appendChild(
            particle
        );


        const duration =
            1800 +
            Math.random() * 2200;


        const rotation =
            Math.random() *
            1000;


        particle.animate(
            [
                {
                    transform:
                        `translateY(0)
                         rotate(0deg)`,

                    opacity: 1
                },

                {
                    transform:
                        `translateY(110vh)
                         rotate(${rotation}deg)`,

                    opacity: 0
                }
            ],
            {
                duration,
                easing:
                    "cubic-bezier(.2,.7,.3,1)"
            }
        );


        setTimeout(
            () =>
                particle.remove(),
            duration
        );

    }

}


/* =========================
   KEYBOARD
========================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.code ===
            "Space"
        ) {

            const tag =
                document.activeElement
                    .tagName;


            if (
                tag !== "INPUT" &&
                tag !== "TEXTAREA"
            ) {

                event.preventDefault();

                spin();

            }

        }


        if (
            event.key === "Escape"
        ) {

            winnerModal.classList
                .add("hidden");

            settingsModal.classList
                .add("hidden");

        }

    }
);


/* =========================
   HTML ESCAPE
========================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;

}


/* =========================
   SPIN BUTTON
========================= */

spinBtn.addEventListener(
    "click",
    spin
);


/* =========================
   INITIALIZE
========================= */

loadLocal();

renderEntries();

renderHistory();

updateStatistics();

drawWheel();