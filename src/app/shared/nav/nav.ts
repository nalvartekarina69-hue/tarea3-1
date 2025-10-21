import { Component } from '@angular/core';
import { Button } from "../../components/button/button";

@Component({
  selector: 'app-nav',
  imports: [Button],
  templateUrl: './nav.html',
  styleUrl: './nav.scss'
})
export class Nav {
lista_nav=[
  {
    nombre:'Personal',
    ruta:'personal'
  },
  {
    nombre:'Business',
    ruta:'business'
  },
  {
    nombre:'Enterprise',
    ruta:'enterprise'
  },
  {
    nombre:'Developer',
    ruta:'developer'
  }
]
}
