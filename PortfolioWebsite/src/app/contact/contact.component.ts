import { Component } from '@angular/core';
import{Title} from '@angular/platform-browser';

@Component({
    selector: 'app-contact',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css'],
    standalone: false
})
export class ContactComponent {
  constructor(private titleservice: Title) {
    this.titleservice.setTitle("AKAT - Contact");
  }
}
