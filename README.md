# Gym Booking App

Aplicación web desarrollada en Angular para la gestión y reserva de turnos en un gimnasio.

## Instalación y ejecución

1. Clona el repositorio y accede al directorio del proyecto:
   ```bash
   git clone [https://github.com/AnaEstrada-05/sistemaGym.git](https://github.com/AnaEstrada-05/sistemaGym.git)
   cd gym-booking-app

### Instala las dependencias:
npm install

### Ejecuta el servidor de desarrollo:
ng serve

## Stack y Versiones
#### Node.js: v18+ / v20+
#### Angular CLI: v17+ (Standalone Components & Control Flow @if / @for)
#### Estilos: SCSS puro (sin librerías externas)

## Arquitectura y Decisiones de Diseño
### Componentes:
#### AppComponent: Maneja el layout global y el estado principal de la clase seleccionada mediante Signals.
#### BookingListComponent: Renderiza las tarjetas de clases y gestiona los estados visuales (Loading, Error, Empty).
#### BookingDetailComponent: Muestra la información detallada de la clase seleccionada y la acción de reserva simulada.

### Comunicación entre componentes: Se implementó comunicación Padre-Hijo mediante @Input() y @Output(), priorizando la simplicidad y el flujo unidireccional de datos para este alcance.

### Manejo de datos asíncronos: El BookingService simula un endpoint GET /bookings utilizando un Observable de RxJS con un retraso artificial (delay) para evidenciar de forma correcta el estado de carga (loading state).

## Decisiones y Alcance
Se omitió el uso de librerías de UI (como Angular Material o Tailwind) cumpliendo estrictamente con la restricción de diseño mediante SCSS nativo.

La acción de reserva decrementa los cupos de manera local y muestra un mensaje de éxito, simulando la persistencia en backend como solicitaba el enunciado.