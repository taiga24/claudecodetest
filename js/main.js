// ==========================================
// ハンバーガーメニュー
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // メニューアイテムをクリックしたら閉じる
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================
    // スクロール時のヘッダー変更
    // ==========================================
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // アクティブナビゲーションリンク
    // ==========================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // ==========================================
    // スクロールアニメーション
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // ==========================================
    // お問い合わせフォーム検証
    // ==========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // エラーメッセージをクリア
            document.querySelectorAll('.form-error').forEach(error => {
                error.textContent = '';
            });

            let isValid = true;

            // 名前の検証
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                showError('name', 'お名前を入力してください');
                isValid = false;
            }

            // メールの検証
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError('email', 'メールアドレスを入力してください');
                isValid = false;
            } else if (!emailRegex.test(email.value)) {
                showError('email', '有効なメールアドレスを入力してください');
                isValid = false;
            }

            // 電話番号の検証（オプション）
            const phone = document.getElementById('phone');
            if (phone && phone.value.trim()) {
                const phoneRegex = /^[0-9-]+$/;
                if (!phoneRegex.test(phone.value)) {
                    showError('phone', '有効な電話番号を入力してください');
                    isValid = false;
                }
            }

            // 会社名の検証（オプション）
            const company = document.getElementById('company');
            // 会社名は任意なので検証不要

            // お問い合わせ内容の検証
            const message = document.getElementById('message');
            if (!message.value.trim()) {
                showError('message', 'お問い合わせ内容を入力してください');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError('message', 'お問い合わせ内容は10文字以上入力してください');
                isValid = false;
            }

            if (isValid) {
                // フォーム送信成功（実際にはサーバーに送信）
                showSuccessMessage();
                contactForm.reset();
            }
        });
    }

    // エラー表示関数
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorDiv = field.parentElement.querySelector('.form-error') ||
                        document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;

        if (!field.parentElement.querySelector('.form-error')) {
            field.parentElement.appendChild(errorDiv);
        }

        field.style.borderColor = '#EF4444';
    }

    // 成功メッセージ表示関数
    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.textContent = 'お問い合わせを送信しました。ご連絡ありがとうございます。';

        contactForm.insertBefore(successDiv, contactForm.firstChild);

        // 3秒後にメッセージを削除
        setTimeout(() => {
            successDiv.remove();
        }, 5000);

        // スクロールしてメッセージを表示
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // 入力時にエラーをクリア
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
            const errorDiv = input.parentElement.querySelector('.form-error');
            if (errorDiv) {
                errorDiv.textContent = '';
            }
        });
    });

    // ==========================================
    // スムーズスクロール（ページ内リンク）
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // ニュース記事のフィルタリング（newsページ用）
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.news-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // アクティブボタンを切り替え
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            newsCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 採用情報の詳細表示（careersページ用）
    // ==========================================
    const jobCards = document.querySelectorAll('.job-card');

    jobCards.forEach(card => {
        const toggleBtn = card.querySelector('.toggle-details');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const details = card.querySelector('.job-details');
                const isOpen = details.style.display === 'block';

                if (isOpen) {
                    details.style.display = 'none';
                    toggleBtn.textContent = '詳細を見る';
                } else {
                    details.style.display = 'block';
                    toggleBtn.textContent = '詳細を閉じる';
                }
            });
        }
    });
});

// ==========================================
// ページ読み込み時のアニメーション
// ==========================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
