// 네비게이션 메뉴 토글
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 네비게이션 링크 클릭 시 메뉴 닫기
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 시간표 데이터
const scheduleData = [
    { subject: '웹 프로그래밍', time: '월 09:00-12:00', location: 'A101', professor: '김교수' },
    { subject: '데이터베이스', time: '화 10:00-13:00', location: 'B205', professor: '이교수' },
    { subject: '머신러닝', time: '수 14:00-17:00', location: 'C301', professor: '박교수' },
    { subject: '인공지능 개론', time: '목 09:00-12:00', location: 'A201', professor: '최교수' },
    { subject: '소프트웨어 공학', time: '금 10:00-13:00', location: 'B102', professor: '정교수' }
];

// 시간표 렌더링
function renderSchedule() {
    const scheduleGrid = document.getElementById('scheduleGrid');
    if (!scheduleGrid) return;

    scheduleGrid.innerHTML = scheduleData.map(item => `
        <div class="schedule-card">
            <h3>${item.subject}</h3>
            <p><strong>시간:</strong> ${item.time}</p>
            <p><strong>장소:</strong> ${item.location}</p>
            <p><strong>교수:</strong> ${item.professor}</p>
        </div>
    `).join('');
}

// 프로젝트 데이터 로드 및 렌더링
async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        console.error('프로젝트 데이터를 불러오는 중 오류가 발생했습니다:', error);
        // 기본 프로젝트 데이터 표시
        renderProjects([]);
    }
}

function renderProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    if (projects.length === 0) {
        projectsGrid.innerHTML = '<p style="text-align: center; color: var(--text-gray);">아직 등록된 프로젝트가 없습니다.</p>';
        return;
    }

    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            ${project.technologies ? `
                <div class="project-tags">
                    ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
            ` : ''}
            ${project.link ? `<a href="${project.link}" target="_blank" style="color: var(--primary-green); margin-top: 1rem; display: inline-block;">자세히 보기 →</a>` : ''}
        </div>
    `).join('');
}

// QnA 게시판 기능
let qnaData = JSON.parse(localStorage.getItem('qnaData')) || [];

function renderQnA() {
    const qnaList = document.getElementById('qnaList');
    if (!qnaList) return;

    if (qnaData.length === 0) {
        qnaList.innerHTML = '<p style="text-align: center; color: var(--text-gray); padding: 2rem;">아직 질문이 없습니다. 첫 번째 질문을 작성해보세요!</p>';
        return;
    }

    qnaList.innerHTML = qnaData.map((item, index) => `
        <div class="qna-item">
            <div class="qna-question">
                <h4>Q. ${item.question}</h4>
                <p>${item.content}</p>
            </div>
            <div class="qna-answers">
                ${item.answers && item.answers.length > 0 ? 
                    item.answers.map(answer => `
                        <div class="answer-item">
                            <p>A. ${answer}</p>
                        </div>
                    `).join('') 
                    : ''
                }
                <div class="answer-form">
                    <textarea class="answer-textarea" id="answer-${index}" placeholder="답변을 입력하세요"></textarea>
                    <button class="btn-small" onclick="addAnswer(${index})">답변 등록</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addQuestion() {
    const titleInput = document.getElementById('questionTitle');
    const contentInput = document.getElementById('questionContent');

    const question = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!question || !content) {
        alert('제목과 내용을 모두 입력해주세요.');
        return;
    }

    qnaData.push({
        question: question,
        content: content,
        answers: []
    });

    localStorage.setItem('qnaData', JSON.stringify(qnaData));

    titleInput.value = '';
    contentInput.value = '';

    renderQnA();
}

function addAnswer(index) {
    const answerInput = document.getElementById(`answer-${index}`);
    const answer = answerInput.value.trim();

    if (!answer) {
        alert('답변 내용을 입력해주세요.');
        return;
    }

    if (!qnaData[index].answers) {
        qnaData[index].answers = [];
    }

    qnaData[index].answers.push(answer);
    localStorage.setItem('qnaData', JSON.stringify(qnaData));

    answerInput.value = '';
    renderQnA();
}

// Contact 폼 처리
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        // 메일 발송을 위한 mailto 링크 생성
        const subject = encodeURIComponent(`포트폴리오 문의: ${name}`);
        const body = encodeURIComponent(`이름: ${name}\n이메일: ${email}\n\n메시지:\n${message}`);
        const mailtoLink = `mailto:henne2120@bible.ac.kr?subject=${subject}&body=${body}`;

        // 새 창에서 메일 클라이언트 열기
        window.location.href = mailtoLink;

        // 폼 초기화
        contactForm.reset();
        
        // 사용자에게 알림
        alert('메일 클라이언트가 열립니다. 메일을 보내주세요!');
    });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    renderSchedule();
    loadProjects();
    renderQnA();
});

// 스크롤 시 네비게이션 효과
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 10px var(--shadow)';
    } else {
        navbar.style.boxShadow = '0 5px 20px var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

