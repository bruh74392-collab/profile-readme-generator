// Tech Badges Configuration Map (Shields.io standard image links)
const TECH_BADGES = {
  javascript: { label: 'JavaScript', url: 'https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E' },
  typescript: { label: 'TypeScript', url: 'https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white' },
  html5: { label: 'HTML5', url: 'https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white' },
  css3: { label: 'CSS3', url: 'https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white' },
  react: { label: 'React', url: 'https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB' },
  vue: { label: 'Vue.js', url: 'https://img.shields.io/badge/vuejs-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D' },
  node: { label: 'Node.js', url: 'https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=node.js&logoColor=white' },
  python: { label: 'Python', url: 'https://img.shields.io/badge/python-%233776AB.svg?style=for-the-badge&logo=python&logoColor=white' },
  golang: { label: 'Go', url: 'https://img.shields.io/badge/go-%2300ADD8.svg?style=for-the-badge&logo=go&logoColor=white' },
  rust: { label: 'Rust', url: 'https://img.shields.io/badge/rust-%23000000.svg?style=for-the-badge&logo=rust&logoColor=white' },
  docker: { label: 'Docker', url: 'https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white' },
  git: { label: 'Git', url: 'https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white' }
};

// Social Badges Configuration Map
const SOCIAL_BADGES = {
  twitter: (username) => `https://img.shields.io/badge/Twitter-%231DA1F2.svg?style=for-the-badge&logo=Twitter&logoColor=white`,
  linkedin: (url) => `https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white`,
  discord: (invite) => `https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white`
};

// App State
let state = {
  title: 'Hi there, I\'m Dayven! 👋',
  subtitle: 'A passionate frontend engineer building clean client-side utilities.',
  github: 'bruh74392-collab',
  twitter: '',
  linkedin: '',
  discord: '',
  selectedTech: ['javascript', 'typescript', 'html5', 'css3', 'react', 'node', 'python', 'git'],
  showStats: true,
  showLanguages: true
};

// DOM Elements
const inpTitle = document.getElementById('inp-title');
const inpSubtitle = document.getElementById('inp-subtitle');
const socialGithub = document.getElementById('social-github');
const socialTwitter = document.getElementById('social-twitter');
const socialLinkedin = document.getElementById('social-linkedin');
const socialDiscord = document.getElementById('social-discord');

const chkShowStats = document.getElementById('chk-show-stats');
const chkShowLanguages = document.getElementById('chk-show-languages');
const techCheckboxes = document.querySelectorAll('input[name="tech"]');

const markdownOutput = document.getElementById('markdown-output');
const btnCopy = document.getElementById('btn-copy');
const copyToast = document.getElementById('copy-toast');
const githubLink = document.getElementById('github-link');

// Set GitHub Link dynamically
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
  const parts = window.location.pathname.split('/');
  if (parts.length >= 2) {
    const repoName = parts[1];
    githubLink.href = `https://github.com/${window.location.hostname.split('.')[0]}/${repoName}`;
  }
}

// Initialize listeners
initListeners();
compileReadme();

function initListeners() {
  // Inputs
  const bindInput = (el, key) => {
    el.addEventListener('input', (e) => {
      state[key] = e.target.value.trim();
      compileReadme();
    });
  };

  bindInput(inpTitle, 'title');
  bindInput(inpSubtitle, 'subtitle');
  bindInput(socialGithub, 'github');
  bindInput(socialTwitter, 'twitter');
  bindInput(socialLinkedin, 'linkedin');
  bindInput(socialDiscord, 'discord');

  // Stats Checkboxes
  chkShowStats.addEventListener('change', (e) => {
    state.showStats = e.target.checked;
    compileReadme();
  });

  chkShowLanguages.addEventListener('change', (e) => {
    state.showLanguages = e.target.checked;
    compileReadme();
  });

  // Tech Checkboxes
  techCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      const activeTech = [];
      techCheckboxes.forEach(c => {
        if (c.checked) activeTech.push(c.value);
      });
      state.selectedTech = activeTech;
      compileReadme();
    });
  });

  btnCopy.addEventListener('click', copyMarkdownText);
}

// Compile Readme Markdown compiler
function compileReadme() {
  let md = '';

  // 1. Header greeting
  if (state.title) {
    md += `# ${state.title}\n\n`;
  }
  if (state.subtitle) {
    md += `${state.subtitle}\n\n`;
  }

  // Add dividing rule
  md += '---\n\n';

  // 2. Tech stack section
  if (state.selectedTech.length > 0) {
    md += '### 🛠️ Tech Stack & Tooling\n\n';
    state.selectedTech.forEach(techKey => {
      const b = TECH_BADGES[techKey];
      if (b) {
        md += `![${b.label}](${b.url}) `;
      }
    });
    md += '\n\n';
  }

  // 3. Social connections
  const hasSocials = state.twitter || state.linkedin || state.discord || state.github;
  if (hasSocials) {
    md += '### 🤝 Connect with me\n\n';
    if (state.github) {
      md += `[![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/${state.github}) `;
    }
    if (state.twitter) {
      md += `[![Twitter](${SOCIAL_BADGES.twitter(state.twitter)})](https://x.com/${state.twitter}) `;
    }
    if (state.linkedin) {
      md += `[![LinkedIn](${SOCIAL_BADGES.linkedin()})](${state.linkedin.startsWith('http') ? state.linkedin : 'https://linkedin.com/in/' + state.linkedin}) `;
    }
    if (state.discord) {
      md += `[![Discord](${SOCIAL_BADGES.discord()})](${state.discord}) `;
    }
    md += '\n\n';
  }

  // 4. Github Stats Cards
  if (state.github && (state.showStats || state.showLanguages)) {
    md += '---\n\n';
    md += '### 📊 Github Stats\n\n';
    md += '<p align="center">\n';
    if (state.showStats) {
      md += `  <img src="https://github-readme-stats.vercel.app/api?username=${state.github}&show_icons=true&theme=nord" alt="GitHub Stats" height="150" />\n`;
    }
    if (state.showLanguages) {
      md += `  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${state.github}&layout=compact&theme=nord" alt="Top Languages" height="150" />\n`;
    }
    md += '</p>\n\n';
  }

  // Render to viewport pre tag
  markdownOutput.textContent = md.trim();
}

// Copy Code
function copyMarkdownText() {
  const code = markdownOutput.textContent;
  if (code) {
    navigator.clipboard.writeText(code).then(() => {
      copyToast.classList.add('show');
      setTimeout(() => {
        copyToast.classList.remove('show');
      }, 2500);
    });
  }
}
