import { Component } from '@angular/core';

@Component({
  selector: 'app-grids',
  imports: [],
  templateUrl: './grids.html',
  styleUrl: './grids.scss'
})
export class Grids {
lista_banking=[
    {name:'Earn Rewards',
      class:'bg-gray-100',
      desc:'It cost nothing to pay with PayPal, youll only be changed a few when you sell somethign',
    image:'gift.png'},
      {name:'Always Protected',
        class:'bg-purple-300/80 col-span-2 text-purple-900',
      desc:'It cost nothing to pay with PayPal, youll only be changed a few when you sell somethign',
    image:'sold.png'},
      {name:'No asset volatility',
        class:'bg-purple-900 col-span-2 text-white',
      desc:'It cost nothing to pay with PayPal, youll only be changed a few when you sell somethign',
    image:'graf.png'},
      {name:'Get Paid Faster',
        class:'bg-gray-200 ',
      desc:'It cost nothing to pay with PayPal, youll only be changed a few when you sell somethign',
    image:'bal.png'}
  ]

}
