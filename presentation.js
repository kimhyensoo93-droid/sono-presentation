/* ============================================
   대명상조 더해피450 프레젠테이션 JavaScript
   키보드/클릭 네비게이션 + 진행바 + 발표자 노트
   ============================================ */

// 전역 변수
let currentSlide = 1;
const totalSlides = 14;
let notesVisible = false;

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 요소 선택
    const slides = document.querySelectorAll('.slide');
    const progressFill = document.querySelector('.progress-fill');

    // 초기화
    updateSlide();

    // 슬라이드 업데이트 함수
    function updateSlide() {
        // 모든 슬라이드 숨기기
        slides.forEach(slide => {
            slide.classList.remove('active', 'prev');
        });

        // 현재 슬라이드 표시
        const activeSlide = document.querySelector(`[data-slide="${currentSlide}"]`);
        if (activeSlide) {
            activeSlide.classList.add('active');
        }

        // 진행바 업데이트
        if (progressFill) {
            const progress = (currentSlide / totalSlides) * 100;
            progressFill.style.width = `${progress}%`;
        }

        // 발표자 노트 숨기기
        hideNotes();

        // URL 해시 업데이트
        window.location.hash = `slide-${currentSlide}`;
    }

    // 다음 슬라이드
    function nextSlide() {
        if (currentSlide < totalSlides) {
            currentSlide++;
            updateSlide();
        }
    }

    // 이전 슬라이드
    function prevSlide() {
        if (currentSlide > 1) {
            currentSlide--;
            updateSlide();
        }
    }

    // 특정 슬라이드로 이동
    function goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= totalSlides) {
            currentSlide = slideNumber;
            updateSlide();
        }
    }

    // 발표자 노트 토글
    function toggleNotes() {
        notesVisible = !notesVisible;
        const activeSlide = document.querySelector('.slide.active');
        const notes = activeSlide ? activeSlide.querySelector('.presenter-notes') : null;

        if (notes) {
            if (notesVisible) {
                notes.classList.add('active');
            } else {
                notes.classList.remove('active');
            }
        }
    }

    // 발표자 노트 숨기기
    function hideNotes() {
        notesVisible = false;
        const allNotes = document.querySelectorAll('.presenter-notes');
        allNotes.forEach(note => note.classList.remove('active'));
    }

    // 키보드 이벤트
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowRight':
            case ' ':
            case 'PageDown':
                e.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                goToSlide(1);
                break;
            case 'End':
                e.preventDefault();
                goToSlide(totalSlides);
                break;
            case 's':
            case 'S':
                e.preventDefault();
                toggleNotes();
                break;
            case 'f':
            case 'F':
                e.preventDefault();
                toggleFullscreen();
                break;
            case 'Escape':
                if (notesVisible) {
                    e.preventDefault();
                    hideNotes();
                }
                break;
        }
    });

    // 숫자 키로 직접 이동 (1-9)
    document.addEventListener('keydown', function(e) {
        const num = parseInt(e.key);
        if (num >= 1 && num <= 9 && !e.shiftKey && !e.ctrlKey && !e.altKey) {
            e.preventDefault();
            goToSlide(num);
        }
    });

    // 슬라이드 클릭 이벤트 (왼쪽 클릭 = 이전, 오른쪽 클릭 = 다음)
    slides.forEach(slide => {
        slide.addEventListener('click', function(e) {
            const slideWidth = slide.offsetWidth;
            const clickX = e.clientX;
            
            if (clickX < slideWidth / 3) {
                // 왼쪽 1/3 클릭 = 이전
                prevSlide();
            } else if (clickX > (slideWidth * 2 / 3)) {
                // 오른쪽 1/3 클릭 = 다음
                nextSlide();
            }
            // 중앙 1/3은 클릭해도 이동 안 함 (버튼 클릭 등을 위해)
        });
    });

    // 마우스 휠 이벤트 (옵션)
    let wheelTimeout;
    document.addEventListener('wheel', function(e) {
        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
            if (e.deltaY > 0) {
                // 아래로 스크롤 = 다음
                nextSlide();
            } else if (e.deltaY < 0) {
                // 위로 스크롤 = 이전
                prevSlide();
            }
        }, 100);
    }, { passive: true });

    // 터치 스와이프 지원 (모바일)
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 왼쪽 스와이프 = 다음
                nextSlide();
            } else {
                // 오른쪽 스와이프 = 이전
                prevSlide();
            }
        }
    }

    // 풀스크린 토글
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('풀스크린 모드 실행 실패:', err);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }

    // URL 해시에서 슬라이드 번호 읽기 (페이지 로드 시)
    const hash = window.location.hash;
    if (hash) {
        const match = hash.match(/slide-(\d+)/);
        if (match) {
            const slideNum = parseInt(match[1]);
            goToSlide(slideNum);
        }
    }

    // 브라우저 뒤로/앞으로 버튼 지원
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash;
        if (hash) {
            const match = hash.match(/slide-(\d+)/);
            if (match) {
                const slideNum = parseInt(match[1]);
                if (slideNum !== currentSlide) {
                    currentSlide = slideNum;
                    updateSlide();
                }
            }
        }
    });

    // 인쇄 전 처리 (모든 슬라이드 표시)
    window.addEventListener('beforeprint', function() {
        // 모든 슬라이드 표시
        slides.forEach(slide => {
            slide.classList.add('active');
            slide.style.pageBreakAfter = 'always';
        });
        
        // 발표자 노트 숨기기
        const allNotes = document.querySelectorAll('.presenter-notes');
        allNotes.forEach(note => {
            note.style.display = 'none';
        });
        
        // 진행 바 숨기기
        if (progressFill) {
            progressFill.style.display = 'none';
        }
        
        // 네비게이션 힌트 숨기기
        const navHint = document.querySelector('.navigation-hint');
        if (navHint) {
            navHint.style.display = 'none';
        }
    });

    // 인쇄 후 복원
    window.addEventListener('afterprint', function() {
        // 발표자 노트 복원
        const allNotes = document.querySelectorAll('.presenter-notes');
        allNotes.forEach(note => {
            note.style.display = '';
        });
        
        // 진행 바 복원
        if (progressFill) {
            progressFill.style.display = '';
        }
        
        // 네비게이션 힌트 복원
        const navHint = document.querySelector('.navigation-hint');
        if (navHint) {
            navHint.style.display = '';
        }
        
        // 현재 슬라이드만 표시
        updateSlide();
    });

    // 키보드 단축키 안내
    console.log(`
    ============================================
    대명상조 더해피450 프레젠테이션 단축키
    ============================================
    
    🔹 슬라이드 이동:
       → / Space / PageDown : 다음 슬라이드
       ← / PageUp : 이전 슬라이드
       Home : 첫 번째 슬라이드
       End : 마지막 슬라이드
       1-9 : 해당 번호 슬라이드로 직접 이동
    
    🔹 발표자 기능:
       S : 발표자 노트 토글
       F : 풀스크린 토글
       ESC : 노트 숨기기
    
    🔹 마우스 조작:
       왼쪽 1/3 클릭 : 이전 슬라이드
       오른쪽 1/3 클릭 : 다음 슬라이드
       휠 스크롤 : 슬라이드 이동
    
    🔹 모바일:
       좌우 스와이프 : 슬라이드 이동
    
    🔹 인쇄:
       Ctrl+P : PDF로 인쇄 (모든 슬라이드 자동 표시)
    
    ============================================
    `);
});
