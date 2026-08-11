// Ananya_College_Mats/college_mats.js

const collegeData = {
    "Data Processing, Wrangling and Visualisation": [
        { title: "Course Introduction", file: "Data Processing, Wrangling and Visualisation/Course_Introduction.pdf", type: "pdf", desc: "Structural overview and module expectations." },
        { title: "Data Preprocessing Notes (Part 1-3)", file: "Data Processing, Wrangling and Visualisation/Data_Preprocessing_Lecture_Notes_(1).pdf", type: "pdf", desc: "Core concepts for cleaning messy economic and structural datasets." },
        { title: "Python Foundations for Pandas", file: "Data Processing, Wrangling and Visualisation/Lecture_1_Python_Foundations_for_Pandas_(1).pdf", type: "pdf", desc: "Lecture 1: Baseline syntactical requirements for dataframe manipulation." },
        { title: "Data Cleaning & Transformation", file: "Data Processing, Wrangling and Visualisation/Lecture_4_Data_Cleaning_and_Transformation_(1).pdf", type: "pdf", desc: "Lecture 4: Handling nulls and structural anomalies." },
        { title: "Missing Values Assignment", file: "Data Processing, Wrangling and Visualisation/Missing_Values_Outliers_Duplicates_Assignment.pdf", type: "pdf", desc: "Practical application of outlier detection." },
        { title: "Synthetic HR Dataset", file: "Data Processing, Wrangling and Visualisation/Synthetic_HR_Missing_Values_100_Rows.xlsx", type: "xls", desc: "100-row workbook designed for imputation practice." }
    ],
    "Introduction To Data Science": [
        { title: "AI Tools Workshop Deck", file: "Introduction-To-Data-Science-Materials/COMMON_Deck_AI-Tools-Workshop_v1.pdf", type: "pdf", desc: "Analysis of current AI utility in data science workflows." },
        { title: "Data Pipeline Demo", file: "Introduction-To-Data-Science-Materials/CS2013_Demo_DataPipeline_v1 (1).html", type: "html", desc: "Interactive visualization of a standard ETL pipeline." },
        { title: "Session 1: Orientation", file: "Introduction-To-Data-Science-Materials/CS2013_Slides_Session01-Orientation_v2.pdf", type: "pdf", desc: "Foundational parameters for the CS2013 curriculum." }
    ],
    "R-Programming Materials": [
        { title: "Introduction & Vectors", file: "R-Programming materials/LMS_Module_1_Introduction_to_R_Programming_Vectors.pptx", type: "pptx", desc: "Module 1: Syntax fundamentals and vector operations." },
        { title: "Lists & Arrays", file: "R-Programming materials/LMS_Module_2_Lists_Arrays_in_R.pptx", type: "pptx", desc: "Module 2: Multi-dimensional data structuring." },
        { title: "Rapid Fire R Tasks", file: "R-Programming materials/Rapid_Fire_R_Tasks_PDF.pdf", type: "pdf", desc: "High-velocity syntax execution drills." },
        { title: "Functions & Strings Tasks", file: "R-Programming materials/R_Functions_Strings_Tasks.pdf", type: "pdf", desc: "String manipulation and custom function definitions." }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('collegeContainer');
    
    for (const [category, files] of Object.entries(collegeData)) {
        const sectionHTML = document.createElement('div');
        sectionHTML.innerHTML = `<h2 class="section-title" style="text-align: left; margin-top: 2rem; border-bottom: 2px solid var(--accent-1); padding-bottom: 10px;">${category}</h2>`;
        
        const grid = document.createElement('div');
        grid.className = 'grid';
        
        files.forEach(file => {
            // Assign specific CSS classes based on file extension
            let tagClass = 'scribble';
            if (file.type === 'pdf') tagClass = 'pdf';
            if (file.type === 'xls') tagClass = 'xls';
            if (file.type === 'pptx') tagClass = 'pptx';
            if (file.type === 'html') tagClass = 'html';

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