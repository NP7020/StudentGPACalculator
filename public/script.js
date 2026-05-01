const gradePoints = {
    'O': 10,
    'A': 9,
    'B': 8,
    'C': 7,
    'D': 6,
    'F': 0
};

let subjects = [];
const formMessage = document.getElementById('form-message');

document.getElementById('subject-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('subject-name').value;
    const category = document.getElementById('subject-category').value;
    const grade = document.getElementById('subject-grade').value.trim().toUpperCase();
    if (gradePoints[grade] !== undefined) {
        subjects.push({ name, category, grade });
        updateList();
        this.reset();
        formMessage.textContent = '';
        formMessage.className = 'form-message';
    } else {
        formMessage.textContent = 'Invalid grade. Please enter O, A, B, C, D, or F.';
        formMessage.className = 'form-message error';
    }
});

function updateList() {
    const list = document.getElementById('subjects-list');
    list.innerHTML = '';
    subjects.forEach((subj, index) => {
        const li = document.createElement('li');
        li.className = `category-${subj.category}`;
        li.innerHTML = `
            <div class="subject-info">
                <span class="subject-name">${subj.name}</span>
                <span class="subject-category category-${subj.category}">${subj.category}</span>
                <span class="subject-grade grade-${subj.grade}">${subj.grade}</span>
            </div>
            <div class="subject-actions">
                <button onclick="editSubject(${index})" class="edit-btn">Edit</button>
                <button onclick="deleteSubject(${index})" class="delete-btn">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function editSubject(index) {
    const subj = subjects[index];
    document.getElementById('subject-name').value = subj.name;
    document.getElementById('subject-category').value = subj.category;
    document.getElementById('subject-grade').value = subj.grade;
    subjects.splice(index, 1);
    updateList();
}

function deleteSubject(index) {
    subjects.splice(index, 1);
    updateList();
}

document.getElementById('calculate-gpa').addEventListener('click', function() {
    if (subjects.length === 0) {
        document.getElementById('gpa-result').textContent = 'No subjects added';
        return;
    }
    let totalPoints = 0;
    let totalCredits = 0;
    subjects.forEach(subj => {
        const points = gradePoints[subj.grade];
        totalPoints += points * 1; // assume 1 credit
        totalCredits += 1;
    });
    const gpa = totalPoints / totalCredits;
    document.getElementById('gpa-result').textContent = `GPA: ${gpa.toFixed(2)}`;
});