import { Component } from '@angular/core';

@Component({
  selector: 'app-grid-shop',
  imports: [],
  templateUrl: './grid-shop.html',
  styleUrl: './grid-shop.scss'
})
export class GridShop {

  lista_shop=[
    {name:'Emaling',
      image:'https://karensupport.com/images/logos/paypal-white.png'
    },
    {name:'Emaling',
      image:'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-white-icon.png'
    },
    {name:'Emaling',
    image:'https://karensupport.com/images/logos/paypal-white.png'
    },
    {name:'Emaling',
      image:'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-white-icon.png'
    },
    {name:'Emaling',
       image:'https://karensupport.com/images/logos/paypal-white.png'
    },
    {name:'Emaling',
       image:'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-white-icon.png'
    },
    {name:'Emaling',
    image:'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/discord-white-icon.png',
      class:'col-start-2'
    }
  ]
}
