import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  lista=[
    {
      name:'Account',
      links:['Savings','Join Accounts','Crypto','Savings','Join Accounts','Crypto']
    },
     {
      name:'Help',
      links:['Savings','Join Accounts','Crypto']
    },
     {
      name:'Finance',
      links:['Savings','Join Accounts','Crypto']
    },
     {
      name:'Company',
      links:['Savings','Join Accounts','Crypto','Join Accounts',]
    }
  ]
  lista_follow=[
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_of_Twitter.svg/2491px-Logo_of_Twitter.svg.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/LinkedIn_icon.svg/1024px-LinkedIn_icon.svg.png','https://img.freepik.com/fotos-premium/facebook-logo_1080029-107.jpg?semt=ais_hybrid&w=740&q=80',

  ]
  lista_p=[
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy'

  ]
}
