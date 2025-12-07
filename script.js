// 대명상조 더해피450 마케팅 전략 가이드 - 인터랙션 스크립트

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 네비게이션 스무스 스크롤
    // ============================================
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.fixed-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // 활성화 상태 업데이트
                updateActiveNav(this);
            }
        });
    });
    
    // ============================================
    // 스크롤 시 활성 네비게이션 업데이트
    // ============================================
    let isScrolling = false;
    
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            window.requestAnimationFrame(function() {
                updateActiveNavOnScroll();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });
    
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('.content-section, .hero-section');
        const navHeight = document.querySelector('.fixed-nav').offsetHeight;
        const scrollPosition = window.scrollY + navHeight + 100;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }
    
    function updateActiveNav(activeLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }
    
    // ============================================
    // 카드 호버 애니메이션 강화
    // ============================================
    const animatedCards = document.querySelectorAll(
        '.stat-item, .growth-card, .resort-card, .quality-card, ' +
        '.feature-card, .service-card, .step-item, .promo-card, ' +
        '.diff-card, .strategy-card, .trend-card, .targeting-card'
    );
    
    animatedCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // ============================================
    // 숫자 카운트 애니메이션
    // ============================================
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const numberObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                numberObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 성장 통계 숫자들 관찰
    const growthNumbers = document.querySelectorAll('.growth-number');
    growthNumbers.forEach(number => {
        numberObserver.observe(number);
    });
    
    function animateNumber(element) {
        const text = element.textContent;
        
        // "150만명" 형태 처리
        if (text.includes('만명')) {
            const targetNumber = parseInt(text.replace('만명', ''));
            animateCount(element, 0, targetNumber, 1500, '만명');
        }
        // "업계 2위" 형태는 애니메이션 없이 유지
        else if (!text.includes('위')) {
            // 다른 숫자 형태는 그대로 유지
        }
    }
    
    function animateCount(element, start, end, duration, suffix = '') {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }
    
    // ============================================
    // 섹션 페이드인 애니메이션
    // ============================================
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(section);
    });
    
    // ============================================
    // 물가 상승 비교 애니메이션
    // ============================================
    const comparisonObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const priceAfter = entry.target.querySelectorAll('.price-after');
                priceAfter.forEach((price, index) => {
                    setTimeout(() => {
                        price.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            price.style.transform = 'scale(1)';
                        }, 300);
                    }, index * 200);
                });
                comparisonObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const inflationSection = document.querySelector('.inflation-comparison');
    if (inflationSection) {
        comparisonObserver.observe(inflationSection);
    }
    
    // ============================================
    // 타임라인 순차 표시
    // ============================================
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const timelineItems = entry.target.querySelectorAll('.timeline-item');
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 150);
                });
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const timelineGrid = document.querySelector('.timeline-grid');
    if (timelineGrid) {
        const timelineItems = timelineGrid.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        timelineObserver.observe(timelineGrid);
    }
    
    // ============================================
    // 프로세스 스텝 순차 애니메이션
    // ============================================
    const processObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const steps = entry.target.querySelectorAll('.step-item');
                steps.forEach((step, index) => {
                    setTimeout(() => {
                        step.style.opacity = '1';
                        step.style.transform = 'translateY(0)';
                    }, index * 200);
                });
                processObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const processSteps = document.querySelector('.process-steps');
    if (processSteps) {
        const steps = processSteps.querySelectorAll('.step-item');
        steps.forEach(step => {
            step.style.opacity = '0';
            step.style.transform = 'translateY(30px)';
            step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        processObserver.observe(processSteps);
    }
    
    // ============================================
    // 마케팅 카피 카드 호버 효과
    // ============================================
    const copyCards = document.querySelectorAll('.copy-card');
    copyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ============================================
    // 스크롤 프로그레스 바 (선택사항)
    // ============================================
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        // 프로그레스 바가 있다면 업데이트
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    
    // ============================================
    // CTA 버튼 클릭 이벤트
    // ============================================
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 내부 링크인 경우 스무스 스크롤
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    const navHeight = document.querySelector('.fixed-nav').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ============================================
    // 테이블 반응형 래퍼
    // ============================================
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        if (!table.parentElement.classList.contains('table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            wrapper.style.overflowX = 'auto';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
    
    // ============================================
    // 프린트 최적화
    // ============================================
    window.addEventListener('beforeprint', function() {
        // 프린트 전 모든 섹션 펼치기
        document.body.classList.add('printing');
    });
    
    window.addEventListener('afterprint', function() {
        document.body.classList.remove('printing');
    });
    
    // ============================================
    // 키보드 네비게이션 (접근성)
    // ============================================
    document.addEventListener('keydown', function(e) {
        // Alt + 숫자키로 섹션 이동
        if (e.altKey && e.key >= '1' && e.key <= '9') {
            e.preventDefault();
            const index = parseInt(e.key) - 1;
            const links = Array.from(navLinks);
            if (links[index]) {
                links[index].click();
            }
        }
    });
    
    // ============================================
    // 성능 최적화: 디바운스 함수
    // ============================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // 리사이즈 이벤트 디바운스
    window.addEventListener('resize', debounce(function() {
        // 필요한 경우 리사이즈 로직 추가
    }, 250));
    
    // ============================================
    // 초기화 완료 로그
    // ============================================
    console.log('🎉 대명상조 더해피450 마케팅 가이드 로드 완료!');
    console.log('📌 네비게이션: Alt + 숫자키로 빠른 이동 가능');
    
    // ============================================
    // 복사 방지 제거 (내부 자료이므로 복사 허용)
    // ============================================
    // 복사, 우클릭 등 제한 없음 - 실무 활용을 위해 자유롭게 허용
    
});

// ============================================
// 유틸리티 함수: 섹션으로 스크롤
// ============================================
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const navHeight = document.querySelector('.fixed-nav').offsetHeight;
        const targetPosition = section.offsetTop - navHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// 전역으로 내보내기 (필요시 외부에서 호출 가능)
window.scrollToSection = scrollToSection;