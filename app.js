const state = {
  talent: [
    { name: 'Maya Lewis', role: 'Content Creator', city: 'New York', availability: 'Available' },
    { name: 'Andre Rivera', role: 'Photographer', city: 'Los Angeles', availability: 'Booked' },
    { name: 'Nia Patel', role: 'Model', city: 'London', availability: 'On Hold' },
  ],
  campaigns: [
    { client: 'Velour Beauty', project: 'Summer Glow Launch', budget: 18000, status: 'Production' },
    { client: 'Orbit Shoes', project: 'Street Motion Reel', budget: 12500, status: 'Pitch' },
  ],
  bookings: [
    { date: '2026-07-08', talent: 'Maya Lewis', campaign: 'Summer Glow Launch', rate: 2400 },
    { date: '2026-07-12', talent: 'Andre Rivera', campaign: 'Street Motion Reel', rate: 3100 },
  ],
};

const nodes = {
  talentList: document.getElementById('talentList'),
  campaignList: document.getElementById('campaignList'),
  bookingRows: document.getElementById('bookingRows'),
  talentForm: document.getElementById('talentForm'),
  campaignForm: document.getElementById('campaignForm'),
  talentSearch: document.getElementById('talentSearch'),
  themeToggle: document.getElementById('themeToggle'),
  kpiTalent: document.getElementById('kpiTalent'),
  kpiCampaigns: document.getElementById('kpiCampaigns'),
  kpiBookings: document.getElementById('kpiBookings'),
  kpiRevenue: document.getElementById('kpiRevenue'),
};

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function renderTalent(filter = '') {
  const query = filter.trim().toLowerCase();
  const list = state.talent.filter((item) =>
    [item.name, item.role, item.city, item.availability].join(' ').toLowerCase().includes(query)
  );

  nodes.talentList.innerHTML = list
    .map(
      (item) => `
      <li>
        <div>
          <strong>${item.name}</strong><br />
          <small>${item.role} • ${item.city}</small>
        </div>
        <span class="badge">${item.availability}</span>
      </li>
    `
    )
    .join('');
}

function renderCampaigns() {
  nodes.campaignList.innerHTML = state.campaigns
    .map(
      (campaign) => `
      <li>
        <div>
          <strong>${campaign.client}</strong><br />
          <small>${campaign.project}</small>
        </div>
        <div>
          <span class="badge">${campaign.status}</span>
          <strong>${formatMoney(campaign.budget)}</strong>
        </div>
      </li>
    `
    )
    .join('');
}

function renderBookings() {
  nodes.bookingRows.innerHTML = state.bookings
    .map(
      (booking) => `
      <tr>
        <td>${booking.date}</td>
        <td>${booking.talent}</td>
        <td>${booking.campaign}</td>
        <td>${formatMoney(booking.rate)}</td>
      </tr>
    `
    )
    .join('');
}

function renderKpis() {
  nodes.kpiTalent.textContent = state.talent.length;
  nodes.kpiCampaigns.textContent = state.campaigns.filter((campaign) => campaign.status !== 'Delivered').length;
  nodes.kpiBookings.textContent = state.bookings.length;
  const revenue = state.campaigns.reduce((sum, campaign) => sum + campaign.budget, 0);
  nodes.kpiRevenue.textContent = formatMoney(revenue);
}

function renderAll() {
  renderTalent(nodes.talentSearch.value);
  renderCampaigns();
  renderBookings();
  renderKpis();
}

nodes.talentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(nodes.talentForm);
  state.talent.unshift({
    name: formData.get('name').toString(),
    role: formData.get('role').toString(),
    city: formData.get('city').toString(),
    availability: formData.get('availability').toString(),
  });
  nodes.talentForm.reset();
  renderAll();
});

nodes.campaignForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(nodes.campaignForm);
  state.campaigns.unshift({
    client: formData.get('client').toString(),
    project: formData.get('project').toString(),
    budget: Number(formData.get('budget')),
    status: formData.get('status').toString(),
  });
  nodes.campaignForm.reset();
  renderAll();
});

nodes.talentSearch.addEventListener('input', (event) => {
  renderTalent(event.target.value);
});

nodes.themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  nodes.themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

renderAll();
