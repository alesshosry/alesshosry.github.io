import { Component } from '@angular/core';
import { faBars, faXmark, faFileArrowDown } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-navigation-bar',
  templateUrl: './navigation-bar.component.html',
  styleUrls: ['./navigation-bar.component.css']
})
export class NavigationBarComponent {
  faBars = faBars;
  faXmark = faXmark;
  faFileArrowDown = faFileArrowDown;
  open = false;

  links = [
    { path: '/', label: 'About' },
    { path: '/publications', label: 'Publications' },
    { path: '/projects', label: 'Projects' },
    { path: '/teaching', label: 'Teaching' },
    { path: '/posts-videos', label: 'Writing & Talks' },
  ];

  close(): void {
    this.open = false;
  }
}
