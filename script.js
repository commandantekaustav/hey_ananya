// Function to close the popup modal smoothly
function closeModal() {
    const modal = document.getElementById('welcomeModal');
    modal.classList.remove('active');
}

// Daily quote generator
const quotes = [
    "“Torture the data, and it will confess to anything.” – Ronald Coase",
    "In God we trust. All others must bring data. 📊",
    "Data Science is just Economics with cooler tools. 🚀",
    "print('You are doing great, Ananya!') 💻",
    "Every complex economic problem has a simple Python solution. 🐍",
    "Warning: May cause spontaneous urges to automate everything. ⚙️"
];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById('daily-quote').innerText = randomQuote;

// ==========================================
// ADD NEW MODULES HERE (Super easy to scale!)
// ==========================================
const modulesData = [
    {
        title: "Ananya tames the `Python`! 🐍",
        link: "https://colab.research.google.com/drive/1U-t8e8950SFz0hSyIJ7dcNHYN4QIIOFi?usp=sharing",
        description: "The fundamentals. Variables, loops, and logic. Let's get comfortable talking to the computer.",
        tags: [
            { text: "📓 .ipynb", className: "ipynb" },
            { text: "📝 Scribbles", className: "scribble" }
        ]
    },
    // {
    //     title: "2. Pandas: Excel on Steroids 🐼",
    //     link: "https://github.com/commandantekaustav/hey_ananya/tree/main/02_Pandas",
    //     description: "Learn how to clean, merge, and analyze massive economic datasets without your computer crashing.",
    //     tags: [
    //         { text: "🐍 .py", className: "py" },
    //         { text: "📓 .ipynb", className: "ipynb" },
    //         { text: "📄 Notes.pdf", className: "pdf" }
    //     ]
    // },
    // {
    //     title: "3. Visualizing Markets 📉",
    //     link: "https://github.com/commandantekaustav/hey_ananya/tree/main/03_Viz",
    //     description: "Creating beautiful charts. Supply, demand, inflation, and market trends using Matplotlib & Seaborn.",
    //     tags: [
    //         { text: "📓 .ipynb", className: "ipynb" },
    //         { text: "📄 CheatSheet.pdf", className: "pdf" }
    //     ]
    // },
    // {
    //     title: "4. Econometrics in Code 🧮",
    //     link: "https://github.com/commandantekaustav/hey_ananya/tree/main/04_Econometrics",
    //     description: "Running regressions and statistical models. Proving economic theories with real-world data.",
    //     tags: [
    //         { text: "🐍 .py", className: "py" },
    //         { text: "📝 Scribbles", className: "scribble" }
    //     ]
    // }
    // TO ADD MORE MODULES, JUST COPY A BLOCK ABOVE, PASTE IT HERE, AND CHANGE THE DETAILS!
];

// Automatically render the modules on the page
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('modulesGrid');
    grid.innerHTML = ''; // Clear previous content

    modulesData.forEach(module => {
        let tagsHTML = '';
        module.tags.forEach(tag => {
            tagsHTML += `<span class="tag ${tag.className}">${tag.text}</span>`;
        });

        const cardHTML = `
            <a href="${module.link}" class="card" target="_blank">
                <h3>${module.title}</h3>
                <p>${module.description}</p>
                <div class="tags">
                    ${tagsHTML}
                </div>
            </a>
        `;

        grid.innerHTML += cardHTML;
    });
});