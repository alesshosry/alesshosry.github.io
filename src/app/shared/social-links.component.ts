import { Component } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faGithub, faLinkedin, faResearchgate, faStackOverflow } from '@fortawesome/free-brands-svg-icons';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';

interface SocialLink { label: string; url: string; icon: IconDefinition; }

@Component({
  selector: 'app-social-links',
  template: `
    <nav class="socials" aria-label="Social profiles">
      <a *ngFor="let s of links" class="social" [href]="s.url" target="_blank" rel="noopener noreferrer"
         [attr.aria-label]="s.label" [title]="s.label">
        <fa-icon [icon]="s.icon"></fa-icon>
      </a>
    </nav>
  `
})
export class SocialLinksComponent {
  links: SocialLink[] = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/aless-hosry-697791186', icon: faLinkedin },
    { label: 'GitHub', url: 'https://github.com/alesshosry', icon: faGithub },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=SWkBYn0AAAAJ', icon: faGraduationCap },
    { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Aless-Hosry', icon: faResearchgate },
    { label: 'Stack Overflow', url: 'https://stackoverflow.com/users/5184636/aless-hosry', icon: faStackOverflow },
  ];
}
