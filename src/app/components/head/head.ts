import { Component, Input } from '@angular/core';
import { Info } from '../../page/inicio/inicio';

@Component({
  selector: 'app-head',
  imports: [],
  templateUrl: './head.html',
  styleUrl: './head.scss'
})
export class Head {
  @Input() nombre:Info[]=[];
  @Input() style:string='';
}
