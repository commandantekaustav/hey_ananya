// scribbles_for_ananya/scribbles.js

const scribblesData = {
    "Day-Wise Notes": [
        {
            title: "Day 0",
            file: "Day0.one",
            type: "one-note",
            desc: "Getting started."
        },
        {
            title: "Day 1",
            file: "Day1.one",
            type: "one-note",
            desc: "Getting started."
        },
        {
            title: "Day 2",
            file: "Open Notebook.onetoc2",
            type: "one-note",
            desc: "Getting started."
        },
        {
            title: "Day 3",
            file: "Python.one",
            type: "one-note",
            desc: "Getting started."
        },
    ],
    // "Topic-Wise Deep Dives": [
    //     {
    //         title: "OLS Regression Breakdown",
    //         file: "ols_scribble.pdf",
    //         type: "pdf",
    //         desc: "Mathematical proof and Python implementation of Ordinary Least Squares."
    //     }
    // ]
};

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('scribblesContainer');
    
    // Iterate over categories
    for (const [category, files] of Object.entries(scribblesData)) {
        // Create Category Header
        const sectionHTML = document.createElement('div');
        sectionHTML.innerHTML = `<h2 class="section-title" style="text-align: left; margin-top: 2rem; border-bottom: 2px solid var(--accent-1); padding-bottom: 10px;">${category}</h2>`;
        
        // Create Grid for Category
        const grid = document.createElement('div');
        grid.className = 'grid';
        
        // Populate Grid Cards
        files.forEach(file => {
            let tagClass = file.type === 'ipynb' ? 'ipynb' : (file.type === 'py' ? 'py' : 'pdf');
            grid.innerHTML += `
                <a href="${file.file}" class="card" target="_blank">
                    <h3>${file.title}</h3>
                    <p>${file.desc}</p>
                    <div class="tags">
                        <span class="tag ${tagClass}">.${file.type}</span>
                    </div>
                </a>
            `;
        });
        
        sectionHTML.appendChild(grid);
        container.appendChild(sectionHTML);
    }
});