async function loadData() {
  const res = await fetch('data.json');
  const data = await res.json();

  // Profile
  document.getElementById('photo').src = data.profile.photoUrl;
  document.getElementById('name').textContent = data.profile.name;
  document.getElementById('tagline').textContent = data.profile.tagline;
  document.getElementById('bio').textContent = data.profile.bio;
  document.getElementById('location').textContent = data.profile.location;
  document.getElementById('email').textContent = data.profile.email;

  // Social links
  const socialEl = document.getElementById('socialLinks');
  data.socialLinks.forEach(link => {
    const a = document.createElement('a');
    a.href = link.url;
    a.textContent = link.platform;
    a.target = '_blank';
    socialEl.appendChild(a);
  });

  // Experience
  const expEl = document.getElementById('experience');
  data.experience.forEach(exp => {
    const end = exp.endDate ? exp.endDate : 'Present';
    expEl.innerHTML += `
      <div class="card">
        <h3>${exp.role} — ${exp.company}</h3>
        <p class="meta">${exp.startDate} – ${end}</p>
        <p>${exp.description}</p>
      </div>`;
  });

  // Education
  const eduEl = document.getElementById('education');
  data.education.forEach(edu => {
    const end = edu.endDate ? edu.endDate : 'Present';
    eduEl.innerHTML += `
      <div class="card">
        <h3>${edu.degree}</h3>
        <p class="meta">${edu.institution} · ${edu.startDate} – ${end}</p>
      </div>`;
  });

  // Skills
  const skillsEl = document.getElementById('skills');
  data.skills.forEach(skill => {
    const tag = document.createElement('span');
    tag.className = 'skill-tag';
    tag.textContent = skill.name;
    skillsEl.appendChild(tag);
  });

  // Projects
  const projEl = document.getElementById('projects');
  data.projects.forEach(proj => {
    projEl.innerHTML += `
      <div class="card">
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank">Live</a>` : ''}
        ${proj.repoUrl ? ` <a href="${proj.repoUrl}" target="_blank">Code</a>` : ''}
      </div>`;
  });
}

loadData();
