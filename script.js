// 移动端菜单切换
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // 汉堡菜单动画
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// 平滑滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// 导航栏滚动效果
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 5%';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '1rem 5%';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
    }
    
    lastScroll = currentScroll;
});

// 卡片发光效果
function addGlow(element) {
    element.style.boxShadow = '0 20px 60px rgba(102, 126, 234, 0.3)';
}

function removeGlow(element) {
    element.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
}

// 表单提交处理
function handleSubmit(e) {
    e.preventDefault();
    
    const btn = document.querySelector('.submit-btn');
    const btnText = btn.querySelector('span');
    const loading = btn.querySelector('.loading');
    const name = document.getElementById('name').value;
    
    // 显示加载动画
    btnText.textContent = '发送中...';
    loading.style.display = 'block';
    btn.disabled = true;
    
    // 模拟发送过程
    setTimeout(() => {
        btnText.textContent = '发送成功！';
        loading.style.display = 'none';
        btn.style.background = '#48bb78';
        
        // 显示成功消息
        showNotification(`感谢 ${name}，消息已收到！我们会尽快回复您。`);
        
        // 重置表单
        document.getElementById('contactForm').reset();
        
        // 恢复按钮
        setTimeout(() => {
            btnText.textContent = '发送消息';
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    }, 1500);
}

// 通知提示
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #48bb78;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 滚动显示动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// 观察所有卡片和服务项
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.card, .service-item, h2');
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
});

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 打字机效果（可选）
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 页面加载完成后执行
window.addEventListener('load', () => {
    // 可以给标题添加打字机效果
    const heroTitle = document.querySelector('.hero h1');
    const originalText = heroTitle.textContent;
    
    // 先隐藏原文字，然后执行打字效果
    heroTitle.style.opacity = '1';
    heroTitle.style.animation = 'none';
    typeWriter(heroTitle, originalText, 100);
});