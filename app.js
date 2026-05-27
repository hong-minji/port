// ==========================================
// 📁 Project Data Store
// ==========================================
const projectsData = {
    1: {
        title: "스타트업 C : 자사 블로그 콘텐츠 개편 및 오가닉 트래픽 30% 증대",
        company: "스타트업 C",
        image: "image/1.jpg",
        metric: "오가닉 트래픽 30% 증대",
        background: "콘텐츠 에디터 인턴으로 근무하며 맡았던 미션은 잠재 고객을 자사 서비스로 유입시키기 위한 '자체 미디어(Owned Media)' 채널의 활성화였습니다. 당시 블로그는 단발성 소식 위주로 운영되고 있어 꾸준한 유입이 부족했습니다.",
        role: "콘텐츠 에디터 인턴 (1인 전담 기획 및 운영)",
        actions: [
            "2030 직장인 타겟 페르소나 분석을 통한 공감형 '오피스 라이프 팁' 시리즈 기획",
            "주 2회 정기 연재 기사 기획 및 아티클 직접 작성 (글쓰기, 이미지 제작 통합 핸들링)",
            "구글/네이버 키워드 도구를 활용한 검색 유입 키워드 추출 및 SEO(검색엔진최적화) 가이드라인 적용"
        ],
        learnings: "이 프로젝트를 통해 단순히 글을 잘 쓰는 것과 마케팅적 글쓰기의 차이를 뼈저리게 느꼈습니다. 아무리 좋은 내용이라도 타겟이 검색하지 않으면 읽히지 않는다는 것을 깨닫고, 데이터에 기반해 글의 소재를 잡고 제목을 선정하는 논리적인 콘텐츠 기획의 힘을 실감했습니다."
    },
    2: {
        title: "에이전시 M : 주요 F&B 브랜드 인스타그램 릴스 바이럴 캠페인",
        company: "에이전시 M",
        image: "image/2.jpg",
        metric: "릴스 오가닉 조회수 15만 회 달성",
        background: "소셜 미디어 마케터 인턴 시절, 주요 F&B 고객사의 신제품 출시에 맞춘 인스타그램 숏폼(릴스) 바이럴 캠페인에 참여하여, 신제품 인지도를 단기간에 폭발적으로 제고하는 프로젝트였습니다.",
        role: "소셜 미디어 마케터 인턴 (기획, 콘티, 편집 직접 핸들링)",
        actions: [
            "당시 틱톡/릴스 급부상 밈(Meme)과 챌린지를 제품 특성과 절묘하게 융합한 아이디어 제안",
            "릴스 숏폼 홍보 영상 상세 콘티(15초) 작성, 촬영 보조 및 CapCut/Premiere 활용 컷 편집 주도",
            "경쟁 채널 인게이지먼트 분석 및 월간 SNS 성과 리포트 도출"
        ],
        learnings: "이 프로젝트는 시각적 후킹(Hooking)의 중요성을 체감한 경험이었습니다. 스크롤을 멈추게 만드는 '초반 3초'를 잡기 위해 팀원들과 수십 개의 레퍼런스를 분석하고 밤낮없이 아이디어를 냈습니다. 브랜드의 톤앤매너를 해치지 않으면서도 트렌드에 탑승하는 정밀한 줄타기의 감각을 익혔습니다."
    },
    3: {
        title: "연합 마케팅 동아리 '마인드맵' : 뷰티 브랜드 팝업스토어 바이럴 영상 기획",
        company: "연합 마케팅 동아리 '마인드맵'",
        image: "image/3.jpg",
        metric: "동아리 최종 프로젝트 1위 (기업 호평)",
        background: "Z세대를 타겟으로 한 뷰티 브랜드의 성수동 팝업스토어 오픈을 널리 알리고 참여율을 극대화하기 위해 진행된 기업 연계 실무 프로젝트였습니다.",
        role: "크리에이티브 팀장 (5명 팀원 리딩 및 연출 총괄)",
        actions: [
            "Z세대 취향을 저격할 B급 감성의 페이크 다큐멘터리 형식 숏폼 홍보 영상 총괄 기획 및 연출",
            "동아리 팀원 간 아이디어 충돌 조율 및 뾰족한 기획 의도로 수렴하는 매니징 수행",
            "촬영 기획, 로케이션 조율, 최종 디렉팅 및 영상 편집 완성도 감수"
        ],
        learnings: "리더로서 '하나의 뾰족한 기획 의도'를 영상이라는 실체로 구현해 내는 디렉팅의 매력을 배웠습니다. 각기 다른 개성을 가진 팀원들의 아이디어를 조율하는 과정에서 원활한 커뮤니케이션 능력과 프로젝트 매니징 역량을 한 단계 성장시킬 수 있었습니다."
    },
    4: {
        title: "연합 마케팅 동아리 '마인드맵' : 가상 비건 브랜드 '그린무드' 채널 운영 실습",
        company: "연합 마케팅 동아리 '마인드맵'",
        image: "image/4.jpg",
        metric: "스토리/댓글 소통 중심의 높은 유저 반응 유도",
        background: "단순 기획서 작성을 넘어, 가상의 브랜드를 런칭하고 인스타그램 계정을 3개월간 직접 운영해보는 동아리 자체 실습 프로젝트였습니다.",
        role: "브랜드 디렉터 / 채널 매니저 (페르소나 정립 및 디자인 총괄)",
        actions: [
            "브랜드 페르소나('환경에 진심인 20대 에코 인플루언서')를 설정하고 채널 비주얼 가이드라인 수립",
            "친환경을 쉽고 유쾌하게 다루는 정보성 카드뉴스 직접 기획 및 디자인 (Figma 활용)",
            "일방적인 정보 피드에서 탈피, 인스타 스토리 및 댓글 롤플레잉을 활용한 양방향 소통 전개"
        ],
        learnings: "콘텐츠 하나하나가 모여 브랜드의 '인격(Persona)'을 형성한다는 것을 배웠습니다. 소셜 미디어 마케팅의 본질은 일방적인 정보 전달이 아니라 '관계 맺기(소통)'에 있음을 깊이 깨달았고, 디테일한 톤앤매너 유지의 중요성도 체감했습니다."
    },
    5: {
        title: "교내 매거진 동아리 '단국에디터스' : 졸업생 및 창업 동아리 심층 인터뷰 기사 발행",
        company: "교내 매거진 동아리 '단국에디터스'",
        image: "image/5.jpg",
        metric: "교내외 배포 매거진 만족도 우수 획득",
        background: "에디터로 활동하며, 재학생들에게 자극과 영감을 줄 수 있는 학교를 빛낸 우수 졸업생 및 교내 창업 동아리 대표들을 조명하는 심층 기획 인터뷰였습니다.",
        role: "매거진 에디터 (섭외, 질문 설계, 대면 인터뷰, 기사 에디팅)",
        actions: [
            "인터뷰이의 숨겨진 이야기와 통찰력을 끌어내기 위한 사전 조사 기반의 입체적 질문지 설계",
            "직접 섭외 및 대면 인터뷰 수행 (인터뷰 분위기 리드 및 대화 조율)",
            "대화 녹취를 가독성 높은 텍스트로 전환하고, 매거진 레이아웃에 맞춰 정제된 매력적인 기사 작성"
        ],
        learnings: "좋은 콘텐츠는 '좋은 질문'에서 시작된다는 진리를 배웠습니다. 누군가의 진정성을 훼손하지 않으면서도 독자가 읽기 쉽고 매력적으로 느끼게 만드는 '글의 온도'를 맞추는 법을 배웠습니다."
    }
};

// ==========================================
// ⚙️ DOM Elements & Controllers
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Project Modal Selectors
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = modalOverlay.querySelector('.modal-close');
    const modalImage = modalOverlay.querySelector('#modal-img');
    const modalCompany = modalOverlay.querySelector('#modal-company');
    const modalTitle = modalOverlay.querySelector('#modal-title');
    const modalBackground = modalOverlay.querySelector('#modal-background');
    const modalRole = modalOverlay.querySelector('#modal-role');
    const modalActions = modalOverlay.querySelector('#modal-actions');
    const modalLearnings = modalOverlay.querySelector('#modal-learnings');
    const modalMetric = modalOverlay.querySelector('#modal-metric');

    const projectCards = document.querySelectorAll('.project-card');

    // ==========================================
    // 💡 Modal Actions
    // ==========================================
    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Render modal content
        modalImage.src = data.image;
        modalImage.alt = data.title;
        modalCompany.textContent = data.company;
        modalTitle.textContent = data.title;
        modalBackground.textContent = data.background;
        modalRole.textContent = data.role;
        modalLearnings.textContent = data.learnings;
        modalMetric.textContent = data.metric;

        // Clear and render actions list
        modalActions.innerHTML = '';
        data.actions.forEach(action => {
            const li = document.createElement('li');
            li.textContent = action;
            modalActions.appendChild(li);
        });

        // Activate Modal with overlay transitions
        modalOverlay.style.display = 'flex';
        // Tiny timeout to trigger transition
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 10);
        
        // Disable body scroll when modal is active
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        
        // Wait for CSS transition
        setTimeout(() => {
            modalOverlay.style.display = 'none';
        }, 300);

        // Re-enable body scroll
        document.body.style.overflow = 'auto';
    }

    // Attach event listeners to project cards
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.id;
            openModal(projectId);
        });
    });

    // Close on button click
    modalCloseBtn.addEventListener('click', closeModal);

    // Close when clicking overlay background
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // 🌊 Scroll Reveal Animation (Micro-interactions)
    // ==========================================
    const revealElements = document.querySelectorAll('.strength-card, .project-card, .skill-tag, .resume-download-box');
    
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            
            // If element is scrolled into view, set visible state
            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Setup initial reveal element styles
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load
});
