import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
lista_card=[
  {name:'Security Teams',
    icon:'fa-solid fa-shield',
    description:'Security teams work to keep your money safe'
  },
  {name:'Safety Funds',
    icon:'fa-solid fa-building-columns',
    description:'Hold money with establiched financial institutions'
  },
  {name:'Authentication',
    icon:'fa-solid fa-face-smile',
    description:'We use top authentication to protect ypur account'
  },
  {name:'Account Place',
    icon:'fa-solid fa-user',
    description:'Place all your account, all in one place'
  }]
}
