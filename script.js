// ページの読み込みが完了したら実行
document.addEventListener('DOMContentLoaded', () => {
    
    // 必要なHTML要素を取得
    const displayArea = document.getElementById('thumbnail-display-area');
    const displayImage = displayArea.querySelector('img');
    const projectLinks = document.querySelectorAll('.project-link');

    // すべての作品リンクにイベントを設定
    projectLinks.forEach(link => {
        
        // マウスがリンクに乗った時の処理
        link.addEventListener('mouseenter', (event) => {
            const thumbnailPath = event.target.getAttribute('data-thumbnail');
            if (thumbnailPath) {
                displayImage.src = thumbnailPath; // 画像を設定
                displayArea.classList.add('visible'); // 表示エリアを可視化
            }
        });

        // マウスがリンクから離れた時の処理
        link.addEventListener('mouseleave', () => {
            displayArea.classList.remove('visible'); // 表示エリアを隠す
        });
    });
});
