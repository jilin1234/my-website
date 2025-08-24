// 平滑滚动到锚点
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 简单的表单验证示例（如果需要添加联系表单）
function validateForm() {
    // 这里可以添加表单验证逻辑
    console.log("表单验证功能已加载");
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log("网站脚本已加载");
    validateForm();
});