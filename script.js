/* =========================================
   TERMINAL PORTFOLIO — JavaScript
   ========================================= */

(() => {
    'use strict';

    // DOM refs
    const output     = document.getElementById('output');
    const bootOutput = document.getElementById('boot-output');
    const cmdInput   = document.getElementById('command-input');
    const termBody   = document.getElementById('terminal-body');

    // History
    let history    = [];
    let historyIdx = -1;

    // ---- ASCII Banner ----
    const BANNER = `
 ██╗   ██╗     ██╗     ██╗ █████╗ ██╗    ██╗ █████╗ ██╗     
 ██║   ██║     ██║     ██║██╔══██╗██║    ██║██╔══██╗██║     
 ██║   ██║     ██║     ██║███████║██║ █╗ ██║███████║██║     
 ██║   ██║██   ██║██   ██║██╔══██║██║███╗██║██╔══██║██║     
 ╚██████╔╝╚█████╔╝╚█████╔╝██║  ██║╚███╔███╔╝██║  ██║███████╗
  ╚═════╝  ╚════╝  ╚════╝ ╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚══════╝`;

    // ---- Data ----
    const ABOUT = [
        '',
        '  <span class="section-header">  ABOUT ME  </span>',
        '',
        '  <span class="color-white bold">Ujjawal Kumar Mahawar</span>',
        '  <span class="color-gray italic">Aspiring Full Stack Developer</span>',
        '',
        '  Passionate developer with <span class="color-yellow bold">1 year</span> of hands-on experience',
        '  in <span class="color-cyan">React</span>, <span class="color-cyan">Next.js</span>, and <span class="color-cyan">SQL</span>.',
        '',
        '  I create efficient, user-friendly applications and love',
        '  contributing to impactful software development projects.',
        '',
    ];

    const EDUCATION = [
        '',
        '  <span class="section-header">  EDUCATION  </span>',
        '',
        '  <span class="color-yellow bold">🎓 Master\'s in Computer Applications</span>',
        '     IPS Academy, Indore  <span class="color-gray">|  2023 – 2025</span>',
        '',
        '  <span class="color-yellow bold">🎓 Bachelor\'s in Computer Applications</span>',
        '     MIMT, Kota  <span class="color-gray">|  2020 – 2023</span>',
        '',
    ];

    const SKILLS = [
        '',
        '  <span class="section-header">  TECHNICAL SKILLS  </span>',
        '',
        '  <span class="color-cyan bold">▸ Frontend</span>',
        '    JavaScript · React JS · Next JS · TypeScript',
        '',
        '  <span class="color-green bold">▸ Backend</span>',
        '    Node.js · Express.js · Next JS · TypeScript · Prisma',
        '',
        '  <span class="color-purple bold">▸ Database</span>',
        '    MySQL · MongoDB · PostgreSQL',
        '',
        '  <span class="color-pink bold">▸ Artificial Intelligence</span>',
        '    Python · Generative AI · AI Agents · RAG',
        '',
        '  <span class="color-orange bold">▸ Additional</span>',
        '    Kotlin · Git · Agile',
        '',
    ];

    const EXPERIENCE = [
        '',
        '  <span class="section-header">  WORK EXPERIENCE  </span>',
        '',
        '  <span class="color-green bold">Full-Stack Developer</span>  <span class="color-gray">@</span> <span class="color-cyan bold">Leaf Tech</span>',
        '  <span class="color-gray">September 2022 – September 2023</span>',
        '',
        '  <span class="color-white">•</span> Created attractive components using <span class="color-yellow">Kotlin Compose</span>,',
        '    increasing user engagement by <span class="color-green bold">25%</span>.',
        '',
        '  <span class="color-white">•</span> Designed and developed components & pages precisely',
        '    to maintain high aesthetics of applications.',
        '',
        '  <span class="color-white">•</span> Managed student & PG/Hostel data efficiently,',
        '    optimising search performance by <span class="color-green bold">30%</span>.',
        '',
    ];

    const PROJECTS = [
        '',
        '  <span class="section-header">  PROJECTS  </span>',
        '',
        '  ┌──────────────────────────────────────────────────────┐',
        '  │  <span class="color-yellow bold">01.</span>  <span class="color-white bold">CaseCobra</span> — Custom Phone Case Store             │',
        '  ├──────────────────────────────────────────────────────┤',
        '  │                                                      │',
        '  │  <span class="color-gray">Stack:</span> <span class="color-cyan">Next JS · React · Tailwind · TypeScript</span>      │',
        '  │         <span class="color-cyan">Kinde · Prisma · Shadcn · PostgreSQL</span>       │',
        '  │                                                      │',
        '  │  <span class="color-white">•</span> Full-stack custom phone case store with            │',
        '  │    image uploading & case design customisation.      │',
        '  │  <span class="color-white">•</span> Admin dashboard for efficient order management.    │',
        '  │  <span class="color-white">•</span> Integrated <span class="color-green">Stripe</span> payment gateway for secure       │',
        '  │    and seamless transactions.                        │',
        '  │  <span class="color-white">•</span> Responsive & intuitive UI/UX design.               │',
        '  │                                                      │',
        '  └──────────────────────────────────────────────────────┘',
        '',
        '  ┌──────────────────────────────────────────────────────┐',
        '  │  <span class="color-yellow bold">02.</span>  <span class="color-white bold">Jayesh Asthana Portfolio</span> — Client Website       │',
        '  ├──────────────────────────────────────────────────────┤',
        '  │                                                      │',
        '  │  <span class="color-gray">Stack:</span> <span class="color-cyan">Next JS · React · Tailwind · Aceternity UI</span>    │',
        '  │                                                      │',
        '  │  <span class="color-white">•</span> Professional portfolio for an affiliate marketer.  │',
        '  │  <span class="color-white">•</span> Responsive & visually appealing design to          │',
        '  │    showcase skills, projects & achievements.         │',
        '  │  <span class="color-white">•</span> Optimised for fast load times & SEO.               │',
        '  │  <span class="color-white">•</span> Clean, modular code for scalability.               │',
        '  │                                                      │',
        '  └──────────────────────────────────────────────────────┘',
        '',
    ];

    const CONTACT = [
        '',
        '  <span class="section-header">  CONTACT  </span>',
        '',
        '  <span class="color-yellow bold">📞  Phone</span>     <span class="color-white">+91 8769959424</span>',
        '  <span class="color-cyan bold">📧  Email</span>     <a class="terminal-link" href="mailto:ujjawalmahawar2002@gmail.com">ujjawalmahawar2002@gmail.com</a>',
        '  <span class="color-blue bold">🔗  LinkedIn</span>  <a class="terminal-link" href="https://linkedin.com/in/ujjawalmahawar" target="_blank" rel="noopener">linkedin.com/in/ujjawalmahawar</a>',
        '  <span class="color-purple bold">🐙  GitHub</span>   <a class="terminal-link" href="https://github.com/ujjawalmahawar" target="_blank" rel="noopener">github.com/ujjawalmahawar</a>',
        '',
    ];

    const HELP = [
        '',
        '  <span class="section-header">  AVAILABLE COMMANDS  </span>',
        '',
        '  <span class="color-green bold">about</span>       <span class="color-gray">—</span>  <span class="color-white">Who am I</span>',
        '  <span class="color-green bold">education</span>   <span class="color-gray">—</span>  <span class="color-white">My academic background</span>',
        '  <span class="color-green bold">skills</span>      <span class="color-gray">—</span>  <span class="color-white">Technical skill set</span>',
        '  <span class="color-green bold">experience</span>  <span class="color-gray">—</span>  <span class="color-white">Work experience</span>',
        '  <span class="color-green bold">projects</span>    <span class="color-gray">—</span>  <span class="color-white">Things I\'ve built</span>',
        '  <span class="color-green bold">contact</span>     <span class="color-gray">—</span>  <span class="color-white">Get in touch</span>',
        '  <span class="color-green bold">all</span>         <span class="color-gray">—</span>  <span class="color-white">Display everything</span>',
        '  <span class="color-green bold">clear</span>       <span class="color-gray">—</span>  <span class="color-white">Clear the terminal</span>',
        '  <span class="color-green bold">help</span>        <span class="color-gray">—</span>  <span class="color-white">Show this menu</span>',
        '',
        '  <span class="color-gray italic">Tip: Use ↑ / ↓ arrows to navigate command history.</span>',
        '',
    ];

    // ---- Helpers ----
    function scrollBottom() {
        termBody.scrollTop = termBody.scrollHeight;
    }

    function printLines(lines, delay = 12, target = output) {
        lines.forEach((html, i) => {
            setTimeout(() => {
                const div = document.createElement('div');
                div.classList.add('line');
                div.innerHTML = html || '&nbsp;';
                div.style.animationDelay = '0s';
                target.appendChild(div);
                scrollBottom();
            }, i * delay);
        });
    }

    function echoCommand(cmd) {
        const div = document.createElement('div');
        div.classList.add('line');
        div.innerHTML = `<span class="cmd-prompt">visitor@ujjawal:~$</span> <span class="cmd-echo">${escapeHtml(cmd)}</span>`;
        output.appendChild(div);
    }

    function escapeHtml(str) {
        const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
        return str.replace(/[&<>"']/g, c => map[c]);
    }

    // ---- Command Router ----
    const COMMANDS = {
        help:       () => printLines(HELP),
        about:      () => printLines(ABOUT),
        education:  () => printLines(EDUCATION),
        skills:     () => printLines(SKILLS),
        experience: () => printLines(EXPERIENCE),
        projects:   () => printLines(PROJECTS),
        contact:    () => printLines(CONTACT),
        clear:      () => { output.innerHTML = ''; },
        all:        () => {
            const all = [
                ...ABOUT, ...EDUCATION, ...SKILLS, ...EXPERIENCE, ...PROJECTS, ...CONTACT,
            ];
            printLines(all);
        },
    };
    // ---- Fuzzy matching (Levenshtein distance) ----
    function levenshtein(a, b) {
        const m = a.length, n = b.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
        for (let i = 0; i <= m; i++) dp[i][0] = i;
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                dp[i][j] = a[i - 1] === b[j - 1]
                    ? dp[i - 1][j - 1]
                    : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
            }
        }
        return dp[m][n];
    }

    function findClosestCommand(input) {
        const cmdNames = Object.keys(COMMANDS);
        let best = null;
        let bestDist = Infinity;
        for (const name of cmdNames) {
            const d = levenshtein(input, name);
            if (d < bestDist) {
                bestDist = d;
                best = name;
            }
        }
        // Only suggest if the distance is reasonable (≤ half the command length)
        return bestDist <= Math.max(2, Math.floor(best.length / 2)) ? best : null;
    }

    function handleCommand(raw) {
        const cmd = raw.trim().toLowerCase();
        echoCommand(raw);

        if (!cmd) return;
        if (COMMANDS[cmd]) {
            COMMANDS[cmd]();
        } else {
            const suggestion = findClosestCommand(cmd);
            const lines = [
                '',
                `  <span class="color-red">Command not found:</span> <span class="color-white">${escapeHtml(cmd)}</span>`,
            ];
            if (suggestion) {
                lines.push(`  <span class="color-gray">Did you mean</span> <span class="color-green bold">${suggestion}</span><span class="color-gray">?</span>`);
            }
            lines.push(
                `  <span class="color-gray">Type <span class="color-green bold">help</span> to see available commands.</span>`,
                '',
            );
            printLines(lines);
        }
    }

    // ---- Events ----
    // ---- Auto-size input so cursor stays next to text ----
    function autoSizeInput() {
        // Use a temporary span to measure text width
        const span = document.createElement('span');
        span.style.visibility = 'hidden';
        span.style.position   = 'absolute';
        span.style.whiteSpace = 'pre';
        span.style.font       = getComputedStyle(cmdInput).font;
        span.textContent      = cmdInput.value || '';
        document.body.appendChild(span);
        cmdInput.style.width = (span.offsetWidth + 2) + 'px';
        document.body.removeChild(span);
    }

    cmdInput.addEventListener('input', autoSizeInput);

    cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = cmdInput.value;
            cmdInput.value = '';
            autoSizeInput();
            if (val.trim()) {
                history.push(val);
                historyIdx = history.length;
            }
            handleCommand(val);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIdx > 0) {
                historyIdx--;
                cmdInput.value = history[historyIdx];
                autoSizeInput();
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIdx < history.length - 1) {
                historyIdx++;
                cmdInput.value = history[historyIdx];
                autoSizeInput();
            } else {
                historyIdx = history.length;
                cmdInput.value = '';
                autoSizeInput();
            }
        }
    });

    // Keep focus on input
    document.addEventListener('click', () => cmdInput.focus());

    // ---- Drag to Move ----
    const terminal   = document.getElementById('terminal');
    const header     = document.getElementById('terminal-header');
    let isDragging   = false;
    let dragOffsetX  = 0;
    let dragOffsetY  = 0;

    // Centre the terminal on load
    function centreTerminal() {
        const rect = terminal.getBoundingClientRect();
        terminal.style.left = ((window.innerWidth  - rect.width)  / 2) + 'px';
        terminal.style.top  = ((window.innerHeight - rect.height) / 2) + 'px';
    }
    centreTerminal();

    header.addEventListener('mousedown', (e) => {
        // Don't start drag if clicking the traffic-light buttons
        if (e.target.closest('.terminal-buttons')) return;
        isDragging  = true;
        dragOffsetX = e.clientX - terminal.offsetLeft;
        dragOffsetY = e.clientY - terminal.offsetTop;
        // Disable boot animation transform so position works
        terminal.style.animation = 'none';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        let newX = e.clientX - dragOffsetX;
        let newY = e.clientY - dragOffsetY;
        // Clamp so the header stays reachable
        newX = Math.max(-terminal.offsetWidth + 100, Math.min(window.innerWidth - 100, newX));
        newY = Math.max(0, Math.min(window.innerHeight - 40, newY));
        terminal.style.left = newX + 'px';
        terminal.style.top  = newY + 'px';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // ---- Boot Sequence ----
    function boot() {
        const bootLines = [
            '<span class="ascii-art">' + BANNER + '</span>',
            '',
            '  <span class="color-gray dim">Initialising terminal …</span>',
        ];

        printLines(bootLines, 30, bootOutput);

        setTimeout(() => {
            const welcome = [
                '',
                '  <span class="color-white bold">Welcome to Ujjawal\'s Terminal Portfolio!</span>',
                '',
                '  <span class="color-gray">I\'m a <span class="color-green bold">Full Stack Developer</span> who builds things for the web.</span>',
                '  <span class="color-gray">Type <span class="color-green bold">help</span> to see the list of available commands.</span>',
                '',
            ];
            printLines(welcome, 25, bootOutput);
        }, bootLines.length * 30 + 400);
    }

    boot();
})();
