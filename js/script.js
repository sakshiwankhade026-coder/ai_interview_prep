// -------------------- Auth Tabs --------------------
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

if(loginTab && signupTab){
loginTab.addEventListener('click', ()=>{
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
});
signupTab.addEventListener('click', ()=>{
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
});
}

// -------------------- Sign-Up --------------------
if(signupForm){
signupForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = signupForm.querySelector('input[type="text"]').value.trim();
    const email = signupForm.querySelector('input[type="email"]').value.trim();
    const password = signupForm.querySelector('input[type="password"]').value.trim();
    const course = signupForm.querySelector('select').value;
    if(!name||!email||!password||!course){alert("Fill all fields!");return;}
    localStorage.setItem('studentProfile', JSON.stringify({name,email,password,course}));
    alert("Sign-Up Successful! Login now.");
    loginTab.click();
});
}

// -------------------- Login --------------------
if(loginForm){
loginForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value.trim();
    const password = loginForm.querySelector('input[type="password"]').value.trim();
    const profile = JSON.parse(localStorage.getItem('studentProfile'));
    if(profile && profile.email===email && profile.password===password){
        alert("Login Successful!");
        window.location.href="dashboard.html";
    } else{alert("Invalid Email or Password!");}
});
}

// -------------------- Profile --------------------
// -------------------- Profile Section --------------------
const profileCardDiv = document.getElementById('profileCard');
const profilePicInput = document.getElementById('profilePicInput');

function loadProfile(){
    const profile = JSON.parse(localStorage.getItem('studentProfile'));
    if(profile){
        profileCardDiv.innerHTML = `
            <img src="${profile.pic || 'https://via.placeholder.com/150/2563EB/FFFFFF?text=User'}" 
                 alt="Profile Picture" id="profileImg">
            <p><strong>Name:</strong> ${profile.name}</p>
            <p><strong>Email:</strong> ${profile.email}</p>
            <p><strong>Course:</strong> ${profile.course}</p>
            <button class="btn-primary" onclick="editProfile()">Edit Name</button>
        `;
    } else {
        profileCardDiv.innerHTML = `<p>No profile found. Please sign up first.</p>`;
    }
}

// Load profile on page load
loadProfile();

// -------------------- Edit Name --------------------
function editProfile(){
    const profile = JSON.parse(localStorage.getItem('studentProfile'));
    const newName = prompt("Edit Profile Name:", profile.name);
    if(newName){
        profile.name = newName;
        localStorage.setItem('studentProfile', JSON.stringify(profile));
        loadProfile();
        alert("Name updated successfully!");
    }
}

// -------------------- Profile Picture Upload --------------------
if(profilePicInput){
    profilePicInput.addEventListener('change', function(e){
        const file = e.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onload = function(){
                const profile = JSON.parse(localStorage.getItem('studentProfile'));
                profile.pic = reader.result; // save as base64
                localStorage.setItem('studentProfile', JSON.stringify(profile));
                loadProfile(); // refresh profile card with new pic
                alert("Profile picture updated!");
            }
            reader.readAsDataURL(file);
        }
    });
}

// -------------------- Logout --------------------
function logout(){
    alert("Logged Out!");
    window.location.href = "auth.html";
}
// -------------------- Interview Logic --------------------
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const resultBox = document.getElementById('result');
const scoreEl = document.getElementById('score');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');

if(questionEl && nextBtn){
    const questions = [
    "Tell me about yourself?",
    "Explain OOP concepts?",
    "What is your greatest strength?",
    "What are your hobbies?",
    "Explain polymorphism?",
    "Why do you want this job?",
    "Describe a challenging project?",
    "What is SQL?",
    "Explain inheritance in OOP?",
    "Tell me about teamwork experience?"
    ];
    let current = 0;
    let score = 0;

    questionEl.textContent = questions[current];

    nextBtn.addEventListener('click', ()=>{
        const ans = answerEl.value.trim();
        if(ans) score +=1; // simple scoring
        current++;
        if(current < questions.length){
            questionEl.textContent = questions[current];
            answerEl.value = "";
            progressBar.style.width = ((current/questions.length)*100) + "%";
        } else {
            progressBar.style.width = "100%";
            document.querySelector('.question-box').style.display = "none";
            resultBox.style.display = "block";
            scoreEl.textContent = score;
            feedbackEl.textContent = score>=7?"Excellent work! Keep practicing.":"Needs improvement. Focus on weak areas.";
        }
    });
}
