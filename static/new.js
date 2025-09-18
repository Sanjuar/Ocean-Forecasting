

    // Configuration
    const API_KEY = 'a05e249a9fc74245d18931762b1294cf';
    const API_URL = 'https://gnews.io/api/v4/search';
    const DEFAULT_QUERY = 'ocean';
    
    // DOM Elements
    const searchInput = document.getElementById('search');
    const searchBtn = document.getElementById('searchBtn');
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const resultsEl = document.getElementById('results');
    
    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
        searchBtn.addEventListener('click', fetchNews);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') fetchNews();
        });
        fetchNews();
    });

    // Fetch news from API
    async function fetchNews() {
        const query = searchInput.value.trim() || DEFAULT_QUERY;
        
        // UI States
        loadingEl.style.display = 'block';
        errorEl.style.display = 'none';
        resultsEl.innerHTML = '';
        
        try {
            const response = await fetch(`${API_URL}?q=${encodeURIComponent(query)}&token=${API_KEY}&lang=en`);
            
            if (!response.ok) {
                throw new Error(`API request failed (Status ${response.status})`);
            }
            
            const data = await response.json();
            
            if (data.articles && data.articles.length > 0) {
                displayNews(data.articles);
            } else {
                throw new Error('No articles found. Try a different search term.');
            }
        } catch (error) {
            showError(error.message);
        } finally {
            loadingEl.style.display = 'none';
        }
    }
    
    // Display news articles
    function displayNews(articles) {
        let html = '';
        
        articles.forEach(article => {
            const date = new Date(article.publishedAt);
            const formattedDate = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
            
            html += `
                <div class="news-card">
                    <h3>${article.title}</h3>
                    <div class="news-meta">
                        ${article.source.name} • ${formattedDate}
                    </div>
                    ${article.image ? `<img src="${article.image}" alt="${article.title}" onerror="this.style.display='none'">` : ''}
                    <p>${article.description || 'No description available.'}</p>
                    <a href="${article.url}" target="_blank">Read full article →</a>
                </div>
            `;
        });
        
        resultsEl.innerHTML = html;
    }
    
    // Show error message
    function showError(message) {
        errorEl.innerHTML = `
            <strong>Error:</strong> ${message}<br><br>
            <button class="refresh-btn" onclick="location.reload()">Refresh Page</button>
            <button class="refresh-btn" onclick="fetchNews()">Try Again</button>
        `;
        errorEl.style.display = 'block';
    }
