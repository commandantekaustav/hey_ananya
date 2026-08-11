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
// script.js - Update the modulesData array
const modulesData = [
    {
    title: "College Materials - Curated",
    link: "Ananya_College_Mats/index.html",
    description: "Core university modules spanning data preprocessing, R programming, and foundational data science principles.",
        tags: [
        { text: "📁 3 Modules", className: "scribble" },
        { text: "📄 21 Resources", className: "pdf" }
        ]
    },
    {
        title: "Scribbles & Daily Notes",
        link: "scribbles_for_ananya/index.html",
        description: "Day-wise and topic-wise rough notes, code snippets, and conceptual breakdowns.",
        tags: [
            { text: "📓 .ipynb", className: "ipynb" },
            { text: "📝 Scribbles", className: "scribble" }
        ]
    }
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