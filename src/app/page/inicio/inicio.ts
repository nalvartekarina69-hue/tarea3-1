import { Component } from '@angular/core';
import { Card } from "./card/card";
import { Head } from "../../components/head/head";
import { Button } from "../../components/button/button";
import { Grids } from "./grids/grids";
import { Faq } from "./faq/faq";
import { GridShop } from "./grid-shop/grid-shop";
export interface Info{
  name:string,
  title:string,
  desc:string
}

@Component({
  selector: 'app-inicio',
  imports: [Card, Head, Button, Grids, Faq, GridShop],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio {
logo=['https://logos-world.net/wp-content/uploads/2024/08/OpenAI-Logo.png'
  ,'https://cdn.prod.website-files.com/60027286c9c66632e2da992b/66cf5317a5b1c4266633e66f_Group%2013303.png',
  'https://cdn.prod.website-files.com/667dbc122361b7454b4720c3/66e47fa5720b209cd19f8d35_Color_ramp.png'
]

nota=[
  {
    desc:'Satisfied users globaly',
    cant:'75K+'
  },
  {
    desc:'Benefical User Cashback',
    cant:'92%'
  }
]

info:Info[]=[
  {
   name:'Our values',
  title:'The strategic choice',
  desc:'Our platform is designed to help businesses make strategic decisions by providing insights and data-driven recommendations'
},
 {
   name:'Feature',
  title:'Future banking you need',
  desc:'Our platform is designed to help businesses make strategic decisions by providing insights and data-driven recommendations'
},
 {
   name:'Integration',
  title:'Shop everwhere, anywhere',
  desc:'Our platform is designed to help businesses make strategic decisions by providing insights and data-driven recommendations'
},
 {
   name:'Pricing',
  title:'Plans for every budget',
  desc:'Our platform is designed to help businesses make strategic decisions by providing insights and data-driven recommendations'
}


]

}
