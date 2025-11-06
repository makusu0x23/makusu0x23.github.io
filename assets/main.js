document.addEventListener('DOMContentLoaded', () => {
  const screen = document.getElementById('screen');
  const boot = document.getElementById('boot');
  const currentYear = new Date().getFullYear();

  const bootLines = [
    'makusu BIOS v0.94',
    `© 1994–${currentYear} makusu systems ltd.`,
    '',
    'Performing memory check... 640K OK',
    'Detecting I/O devices... OK',
    'Loading makusu.sys... done',
    'Initializing kernel modules...',
    '→ core modules [loaded]',
    '→ network modules [loaded]',
    '→ drivers [loaded]',
    '',
    'Mounting root filesystem... OK',
    'Activating low-frequency emitters... stable',
    'Synchronizing system clock... synced',
    'Starting user session...',
    '',
    '[ OK ] system ready',
    'login: makusu'
  ];

  const finalInfo = [
    'makusu',
    'software engineer, backend relic.',
    'emits low frequencies. signals stay clean.',
    'github: https://github.com/makusu0x23',
    'email: makusu0x23@proton.me',
    'other: comming soon...'
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentLine = '';

  function startDegauss() {
    const degauss = document.createElement('div');
    degauss.className = 'crt-degauss';
    document.body.appendChild(degauss);
    setTimeout(() => {
      degauss.remove();
      setTimeout(typeNextChar, 400);
    }, 800);
  }

  function typeNextChar() {
    if (lineIndex < bootLines.length) {
      const line = bootLines[lineIndex];
      if (charIndex < line.length) {
        currentLine += line[charIndex];
        const previousText = lineIndex > 0
          ? boot.textContent.split('\n').slice(0, lineIndex).join('\n') + '\n'
          : '';
        boot.innerHTML = previousText + currentLine + '<span class="cursor"></span>';
        charIndex++;
        setTimeout(typeNextChar, 15 + Math.random() * 35);
      } else {
        currentLine += '\n';
        const previousText = lineIndex > 0
          ? boot.textContent.split('\n').slice(0, lineIndex).join('\n') + '\n'
          : '';
        boot.innerHTML = previousText + currentLine + '<span class="cursor"></span>';
        lineIndex++;
        charIndex = 0;
        currentLine = '';
        setTimeout(typeNextChar, 150 + Math.random() * 300);
      }
    } else {
      setTimeout(() => {
        const flash = document.createElement('div');
        flash.className = 'crt-flash';
        document.body.appendChild(flash);

        boot.style.transition = 'opacity 0.4s ease';
        boot.style.opacity = '0';

        setTimeout(() => {
          boot.remove();
          flash.remove();
          finalInfo.forEach((line, i) => {
            const div = document.createElement('div');
            div.textContent = line;
            div.className = 'final-line';
            div.style.animationDelay = (i * 0.15) + 's';
            screen.appendChild(div);
          });
        }, 400);
      }, 600);
    }
  }

  startDegauss();
});
