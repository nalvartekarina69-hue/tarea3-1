import { Component, OnInit, signal } from '@angular/core';
import { Button } from "../../../components/button/button";

@Component({
  selector: 'app-faq',
  imports: [Button],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq implements OnInit {
  toggle = signal<boolean[]>([]);

  ngOnInit() {
    // Inicializa el array con false para cada elemento
    this.toggle.set(this.list.map(() => false));
  }

  onToggle(index: number) {
    const current = this.toggle();
    current[index] = !current[index];
    this.toggle.set([...current]); // Crea un nuevo array para que Angular detecte el cambio
  }
  list = [
    {
      question: '¿Cómo puedo crear una cuenta?',
      answer:
        'Para crear una cuenta, haz clic en el botón de registro en la esquina superior derecha y completa el formulario con tu información.',
    },
    {
      question: '¿Olvidé mi contraseña, qué hago?',
      answer:
        "Haz clic en 'Olvidé mi contraseña' en la página de inicio de sesión y sigue las instrucciones para restablecerla.",
    },
    {
      question: '¿Cómo puedo contactar al soporte?',
      answer:
        'Puedes contactar al soporte a través del formulario de contacto en nuestra página o enviando un correo a.',
    },
  ];
}
