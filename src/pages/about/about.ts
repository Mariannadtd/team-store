import './about.css';
import { createElement } from '../../utils/create-element.js';

interface TeamMember {
  name: string;
  role: string;
  githubNickname: string;
  githubUrl: string;
  contribution: string;
}

export function renderAboutPage(): HTMLElement {
  const container = createElement('div', 'about-container');

  const heroSection = createElement('section', 'hero-about');
  const title = createElement('h1', 'about-title', 'About us...');
  const subtitle = createElement('p', 'about-subtitle');
  const shopName = createElement('a', 'shop-name', 'VINTAGE');
  shopName.href = '#';
  subtitle.append(
    'Welcome to ',
    shopName,
    ', your online destination for classic and vintage mobile phones. From iconic 90s bricks and durable Nokias to the unmistakable flip phones of the 2000s, we curate the handhelds that defined a generation. Whether you’re a collector, looking for a digital detox, or simply miss the satisfying snap of a flip phone, we bring retro mobile tech straight to your door.',
  );
  heroSection.append(title, subtitle);

  const teamSection = createElement('section', 'team-about');
  const teamHeading = createElement('h2', '', 'Meet our Team');
  const teamDescription = createElement(
    'p',
    '',
    'We are a passionate group of developers dedicated to creating a seamless online shopping experience for classic and vintage mobile phones. Our team combines expertise in web development, design, and user experience to bring you a platform that is both functional and visually appealing.',
  );
  const teamGrid = createElement('div', 'team-grid');

  const members: TeamMember[] = [
    {
      name: 'Marina Romanova',
      role: 'Lead Frontend Developer',
      githubNickname: 'Mariannadtd',
      githubUrl: 'https://github.com/Mariannadtd',
      contribution:
        'Project structure and planning, Task distribution, Cart page and functionality',
    },
    {
      name: 'Vladislavs Bratusevs',
      role: 'Frontend Developer',
      githubNickname: 'vladBratu5evs',
      githubUrl: 'https://github.com/vladBratu5evs',
      contribution: 'About & product pages, Header section, filter functionality, initial design',
    },
  ];

  members.forEach((member) => {
    const memberItem = createElement('div', 'grid-item');
    const nameItem = createElement('h3', '', member.name);

    const detailsList = createElement('ul', 'details-list');
    const roleItem = createElement('li', '', `Role: `);
    const roleSpan = createElement('span', '', `${member.role}`);
    roleItem.append(roleSpan);

    const gitHubItem = createElement('li', '', 'GitHub: ');
    const gitHubLink = createElement('a', '', member.githubNickname);
    gitHubLink.href = member.githubUrl;
    gitHubLink.target = '_blank';
    gitHubLink.rel = 'noopener noreferrer';
    gitHubItem.append(gitHubLink);

    const contributionItem = createElement('li', '', `Contribution: `);
    const contributionText = createElement('span', '', `${member.contribution}`);
    contributionItem.append(contributionText);

    detailsList.append(roleItem, gitHubItem, contributionItem);
    memberItem.append(nameItem, detailsList);
    teamGrid.append(memberItem);
  });
  teamSection.append(teamHeading, teamDescription, teamGrid);

  container.append(heroSection, teamSection);
  return container;
}
