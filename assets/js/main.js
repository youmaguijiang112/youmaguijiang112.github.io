// ========================================
//  Main JavaScript - Mingxi's Universe
// ========================================

// ---------- 留言板功能 ----------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('guestbook-form');
  const messagesContainer = document.getElementById('guestbook-messages');
  const stars = document.querySelectorAll('.star');
  let currentRating = 0;

  // 加载本地存储的留言
  loadMessages();

  // 星级评分交互
  stars.forEach(star => {
    star.addEventListener('click', () => {
      currentRating = parseInt(star.getAttribute('data-rating'));
      updateStars(currentRating);
    });

    star.addEventListener('mouseover', () => {
      const rating = parseInt(star.getAttribute('data-rating'));
      updateStars(rating);
    });
  });

  const starRatingContainer = document.querySelector('.star-rating');
  if (starRatingContainer) {
    starRatingContainer.addEventListener('mouseleave', () => {
      updateStars(currentRating);
    });
  }

  function updateStars(rating) {
    stars.forEach(s => {
      const r = parseInt(s.getAttribute('data-rating'));
      if (r <= rating) {
        s.textContent = '★';
        s.classList.add('active');
      } else {
        s.textContent = '☆';
        s.classList.remove('active');
      }
    });
  }

  // 表单提交
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('gb-name').value.trim();
    const message = document.getElementById('gb-message').value.trim();

    if (!name || !message) return;

    if (currentRating <= 1) {
      // 差评被小怪兽吃掉 😈
      addMessageItem(name, '（这条留言被小怪兽吃掉了 🐉）', 0);
    } else {
      addMessageItem(name, message, currentRating);
    }

    // 清空表单
    form.reset();
    currentRating = 0;
    updateStars(0);

    // 保存到 localStorage
    saveMessages();
  });

  function addMessageItem(name, text, rating) {
    const div = document.createElement('div');
    div.className = 'gb-message';

    const starsHtml = rating > 0 ? ' ★'.repeat(rating) : '';

    div.innerHTML = `
      <div>
        <span class="gb-message-name">${escapeHtml(name)}</span>
        <span class="gb-message-stars">${starsHtml}</span>
      </div>
      <p class="gb-message-text">${escapeHtml(text)}</p>
    `;

    messagesContainer.prepend(div);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function saveMessages() {
    const messages = [];
    document.querySelectorAll('.gb-message').forEach(item => {
      const name = item.querySelector('.gb-message-name').textContent.trim();
      const starsText = item.querySelector('.gb-message-stars')?.textContent.trim() || '';
      const text = item.querySelector('.gb-message-text').textContent.trim();
      const rating = (starsText.match(/★/g) || []).length;
      messages.push({ name, text, rating });
    });
    localStorage.setItem('guestbook-messages', JSON.stringify(messages));
  }

  function loadMessages() {
    const saved = localStorage.getItem('guestbook-messages');
    if (!saved) return;
    try {
      const messages = JSON.parse(saved);
      messages.forEach(msg => addMessageItem(msg.name, msg.text, msg.rating));
    } catch (err) {
      // ignore
    }
  }

  // ---------- 滚动高亮导航 ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--accent)';
      }
    });
  });
});
