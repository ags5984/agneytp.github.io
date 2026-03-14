const form = document.getElementById('assessment-form');
const resultContent = document.getElementById('result-content');

const careerTracks = {
  technology: {
    name: 'Technology & Engineering',
    careers: ['Software Developer', 'Data Analyst', 'Robotics Engineer', 'Cybersecurity Specialist']
  },
  creative: {
    name: 'Creative & Design',
    careers: ['UX/UI Designer', 'Content Creator', 'Animation Artist', 'Digital Marketer']
  },
  people: {
    name: 'People, Service & Leadership',
    careers: ['Teacher', 'Psychologist', 'HR Specialist', 'Public Administrator']
  },
  business: {
    name: 'Business & Entrepreneurship',
    careers: ['Entrepreneur', 'Business Analyst', 'Sales Strategist', 'Operations Manager']
  },
  health: {
    name: 'Health & Life Sciences',
    careers: ['Doctor', 'Physiotherapist', 'Nutritionist', 'Medical Lab Technologist']
  }
};

function ageGuidance(age) {
  if (age <= 14) return 'Focus on broad exploration: coding basics, creativity projects, and communication activities.';
  if (age <= 17) return 'Build foundational skills and choose a stream that aligns with your top strengths.';
  if (age <= 22) return 'Pick degree/specialization paths and gain internship exposure early.';
  return 'Upskill strategically, validate with projects/certifications, and build a professional portfolio.';
}

function calculateScores(data) {
  const scores = {
    technology: Number(data.analytical) + Number(data.technology),
    creative: Number(data.creative),
    people: Number(data.communication) + Number(data.service),
    business: Number(data.business) + Number(data.leadership),
    health: Number(data.health) + Number(data.service)
  };

  if (data.problemStyle === 'data') scores.technology += 2;
  if (data.problemStyle === 'design') scores.creative += 2;
  if (data.problemStyle === 'people') scores.people += 2;
  if (data.problemStyle === 'operations') scores.business += 2;

  if (data.motivation === 'innovation') scores.technology += 1;
  if (data.motivation === 'impact') scores.people += 1;
  if (data.motivation === 'income') scores.business += 1;
  if (data.motivation === 'stability') scores.health += 1;

  if (data.environment === 'field') scores.health += 1;
  if (data.environment === 'remote') scores.technology += 1;
  if (data.environment === 'hybrid') scores.business += 1;

  return scores;
}

function sortedTracks(scores) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => key);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const age = Number(data.age);

  const scores = calculateScores(data);
  const ranked = sortedTracks(scores);
  const topTrack = careerTracks[ranked[0]];
  const secondTrack = careerTracks[ranked[1]];

  const topCareers = [...topTrack.careers.slice(0, 3), ...secondTrack.careers.slice(0, 2)];

  const keyTraits = [
    Number(data.analytical) >= 4 ? 'Strong analytical thinking' : null,
    Number(data.creative) >= 4 ? 'High creativity' : null,
    Number(data.communication) >= 4 ? 'Strong communicator' : null,
    Number(data.leadership) >= 4 ? 'Leadership potential' : null,
    Number(data.service) >= 4 ? 'Empathetic and people-focused' : null,
    Number(data.business) >= 4 ? 'Business-oriented mindset' : null
  ].filter(Boolean);

  resultContent.innerHTML = `
    <article class="report">
      <p><strong>${data.name}</strong>, based on your age (${age}) and assessment profile, your primary fit is:</p>
      <h3>${topTrack.name}</h3>
      <div>
        <span class="tag">Primary fit: ${topTrack.name}</span>
        <span class="tag">Secondary fit: ${secondTrack.name}</span>
        <span class="tag">Education: ${data.education}</span>
      </div>
      <p><strong>Age Guidance:</strong> ${ageGuidance(age)}</p>
      <p><strong>Top Career Suggestions:</strong></p>
      <ul class="recommendations">
        ${topCareers.map((career) => `<li>${career}</li>`).join('')}
      </ul>
      <p><strong>Observed Strengths:</strong> ${keyTraits.length ? keyTraits.join(', ') : 'Balanced profile; continue exploring to discover clear strengths.'}</p>
      <p><strong>Next Steps:</strong> Build 2 projects, talk to 1 professional in this field, and choose one skill course to test your fit in the next 90 days.</p>
    </article>
  `;
});
