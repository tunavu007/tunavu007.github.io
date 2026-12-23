let allData = [];
let currentFilter = 'all';

const contentList = document.getElementById('content-list');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

fetch('data.json')
    .then(res => res.json())
    .then(data => {
        allData = data;
        renderItems();
    });

function renderItems() {
    const keyword = searchInput.value.toLowerCase();
    contentList.innerHTML = '';

    const filtered = allData.filter(item => {
        const matchFilter = currentFilter === 'all' || item.type === currentFilter;
        const matchSearch = item.title.toLowerCase().includes(keyword) || item.summary.toLowerCase().includes(keyword);
        return matchFilter && matchSearch;
    });

    filtered.forEach(item => {
        const badgeClass = item.tag.toLowerCase();
        const actionBtn = item.type === 'file'
            ? `<a href="${item.fileUrl}" download class="btn-action download">⬇ Tải xuống (${item.tag})</a>`
            : `<a href="#" onclick="alert(\`${item.content.replace(/`/g, "'")}\`); return false;" class="btn-action">Đọc bài viết</a>`;

        contentList.innerHTML += `
            <article class="card">
                <div>
                    <span class="badge ${badgeClass}">${item.tag}</span>
                    <h2>${item.title}</h2>
                    <div class="date">Ngày đăng: ${item.date}</div>
                    <p>${item.summary}</p>
                </div>
                ${actionBtn}
            </article>
        `;
    });
}

searchInput.addEventListener('input', renderItems);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderItems();
    });
});
