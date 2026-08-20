/**
 * Interactive Developer Terminal Widget for Yuvanraju R Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  const terminalHistory = document.getElementById('terminal-history');
  const terminalInput = document.getElementById('terminal-input');
  const quickChips = document.querySelectorAll('.cmd-chip');

  if (!terminalInput || !terminalHistory) return;

  const commandData = {
    help: `Available commands:
  • <span style="color: #58a6ff;">whoami</span>       - Quick bio & professional identity
  • <span style="color: #58a6ff;">skills</span>       - Technical skill matrix & proficiency
  • <span style="color: #58a6ff;">projects</span>     - Production web apps & GitHub repos
  • <span style="color: #58a6ff;">experience</span>   - UI/UX Design internship details
  • <span style="color: #58a6ff;">education</span>    - B.Tech in AI & Data Science (CGPA: 7.76)
  • <span style="color: #58a6ff;">certs</span>        - Professional certifications
  • <span style="color: #58a6ff;">contact</span>      - Email, phone, LinkedIn, GitHub
  • <span style="color: #58a6ff;">resume</span>       - Download official PDF resume
  • <span style="color: #58a6ff;">sudo hire</span>    - Fast-track interview invitation 🚀
  • <span style="color: #58a6ff;">clear</span>        - Clear terminal screen`,

    whoami: `<strong style="color:#7ee787;">Yuvanraju R</strong> — Full Stack Developer & AI/Data Science Student
Passionate about building scalable web apps with React.js, Python, SQL, and modern UI/UX design.
Location: Coimbatore, Tamil Nadu, India | Available for Software Developer roles.`,

    skills: `<span style="color:#79c0ff;">[Core Languages]</span>: Python, JavaScript (ES6+), SQL, HTML5, CSS3
<span style="color:#79c0ff;">[Web & Frameworks]</span>: React.js, RESTful APIs, Responsive UI, Firebase
<span style="color:#79c0ff;">[Deployment & Cloud]</span>: Vercel, Firebase Hosting, CI/CD Basics, Git/GitHub
<span style="color:#79c0ff;">[UI/UX & Design]</span>: Figma, Interactive Prototyping, Wireframing, Design Systems
<span style="color:#79c0ff;">[Core Practices]</span>: SDLC, OOP, Data Structures & Algorithms, Agile/Scrum`,

    projects: `<span style="color:#34d399;">1. Step Tracker (React.js, Firebase Auth & Realtime DB, Vercel)</span>
   ↳ Real-time fitness tracking & daily step visualizations
   ↳ Repo: https://github.com/yuvan0001/step_tracker

<span style="color:#34d399;">2. Plant Doctor (React.js, Image Diagnosis UI, Firebase, Vercel)</span>
   ↳ AI-assisted plant health assessment & disease diagnosis
   ↳ Repo: https://github.com/yuvan0001/Plant-Docter

<span style="color:#34d399;">3. Your Translator (JavaScript, RESTful APIs, Modern CSS3)</span>
   ↳ Real-time language translation across 50+ languages
   ↳ Repo: https://github.com/yuvan0001/CodeAlpha-Your-Translator

<span style="color:#34d399;">4. Licious Clone (React.js, Reusable UI Components, Agile)</span>
   ↳ Gourmet e-commerce store with dynamic cart and catalog
   ↳ Repo: https://github.com/yuvan0001/licious`,

    experience: `<span style="color:#f2cc60;">Profenaa Technology, Coimbatore</span> (12/2025 – 01/2026)
<span style="color:#58a6ff;">Role: UI & UX Design Intern</span>
• Designed intuitive interfaces and design systems in Figma.
• Built interactive prototypes and validated UX via user-centered feedback.
• Collaborated cross-functionally with dev teams for pixel-perfect delivery.`,

    education: `<span style="color:#bc8cff;">RVS College of Engineering and Technology, Coimbatore</span>
<span style="color:#ffffff;">Degree:</span> B.Tech in Artificial Intelligence and Data Science
<span style="color:#7ee787;">CGPA:</span> 7.76 / 10.0
<span style="color:#8b949e;">Key Subjects:</span> DSA, OOP, Machine Learning, Database Management, Web Tech`,

    certs: `• <span style="color:#7ee787;">UI & UX Design</span> (Figma & Prototyping)
• <span style="color:#79c0ff;">Full Stack Development</span> (React.js & Python)
• <span style="color:#f2cc60;">Data Analyst</span> (SQL & Data Insights)
• <span style="color:#bc8cff;">Artificial Intelligence</span> (ML & Python)`,

    contact: `📧 Email: <a href="mailto:ryuvan676@gmail.com" style="color:#58a6ff; text-decoration:underline;">ryuvan676@gmail.com</a>
📞 Phone: <span style="color:#7ee787;">+91 6382472392</span>
💼 LinkedIn: <a href="https://linkedin.com/in/yuvan-raj-13a099324" target="_blank" style="color:#58a6ff; text-decoration:underline;">yuvan-raj-13a099324</a>
🐙 GitHub: <a href="https://github.com/yuvan0001" target="_blank" style="color:#58a6ff; text-decoration:underline;">github.com/yuvan0001</a>`,

    resume: `<span style="color:#7ee787;">Downloading Yuvanraju_R_Resume.pdf...</span> (Opening in new tab)`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();

    // Create prompt line in history
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-line';
    commandLine.innerHTML = `<span class="t-prompt">visitor@yuvanraju:~$</span> <span class="t-cmd">${escapeHTML(rawCmd)}</span>`;
    terminalHistory.appendChild(commandLine);

    if (cmd === 'clear') {
      terminalHistory.innerHTML = '';
      return;
    }

    const responseLine = document.createElement('div');
    responseLine.className = 't-response';

    if (cmd === '') {
      // blank
    } else if (cmd === 'help') {
      responseLine.innerHTML = commandData.help;
    } else if (cmd === 'whoami' || cmd === 'about') {
      responseLine.innerHTML = commandData.whoami;
    } else if (cmd === 'skills') {
      responseLine.innerHTML = commandData.skills;
    } else if (cmd === 'projects') {
      responseLine.innerHTML = commandData.projects;
    } else if (cmd === 'experience') {
      responseLine.innerHTML = commandData.experience;
    } else if (cmd === 'education') {
      responseLine.innerHTML = commandData.education;
    } else if (cmd === 'certs' || cmd === 'certifications') {
      responseLine.innerHTML = commandData.certs;
    } else if (cmd === 'contact') {
      responseLine.innerHTML = commandData.contact;
    } else if (cmd === 'resume' || cmd === 'cv') {
      responseLine.innerHTML = commandData.resume;
      window.open('assets/docs/Yuvanraju_R_Resume.pdf', '_blank');
    } else if (cmd === 'sudo hire' || cmd === 'hire') {
      responseLine.innerHTML = `<span style="color:#7ee787; font-size:1.05rem;">🎉 Access Granted! You are about to hire an exceptional Software Developer!</span><br>Let's connect: <a href="mailto:ryuvan676@gmail.com?subject=Job%20Opportunity%20for%20Yuvanraju%20R" style="color:#58a6ff; text-decoration:underline; font-weight:bold;">Send an Interview Invite (ryuvan676@gmail.com)</a>`;
    } else {
      responseLine.innerHTML = `<span style="color:#f85149;">zsh: command not found: ${escapeHTML(rawCmd)}</span>. Type <span style="color:#58a6ff; cursor:pointer;" onclick="runTermCmd('help')">'help'</span> for a list of valid commands.`;
    }

    terminalHistory.appendChild(responseLine);
    terminalHistory.scrollTop = terminalHistory.scrollHeight;
  }

  window.runTermCmd = function(cmd) {
    terminalInput.value = '';
    executeCommand(cmd);
  };

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      executeCommand(val);
    }
  });

  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) executeCommand(cmd);
    });
  });

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
});
