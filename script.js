// Obtener la fecha de inicio desde el meta tag en el HTML
const startDateString = document.querySelector('meta[name="start-date"]').content;
const startDate = new Date(startDateString);

// Elementos para el contador
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

function updateCounter() {
    const now = new Date();
    // Calcular la diferencia total en milisegundos
    const diff = now.getTime() - startDate.getTime();

    if (diff < 0) {
        // Si la fecha es en el futuro, se calcula el tiempo restante y se muestra 00:00:00:00 hasta la fecha.
        
        // En este caso, como la página es para celebrar el inicio,
        // vamos a dejar el contador en 00:00:00:00 hasta que la relación inicie.
        
        const futureDiff = startDate.getTime() - now.getTime();

        const totalFutureSeconds = Math.floor(futureDiff / 1000);
        
        const secondsInDay = 3600 * 24;
        const secondsInHour = 3600;
        const secondsInMinute = 60;
        
        // Días
        const days = Math.floor(totalFutureSeconds / secondsInDay);
        
        // Horas
        const hours = Math.floor((totalFutureSeconds % secondsInDay) / secondsInHour);
        
        // Minutos
        const minutes = Math.floor((totalFutureSeconds % secondsInHour) / secondsInMinute);
        
        // Segundos
        const seconds = totalFutureSeconds % secondsInMinute;

        // Mostrar el tiempo restante hasta el inicio (opcional: si quieres que cuente hacia atrás)
        // Por ahora, lo dejamos en 00:00:00:00 como un contador que espera a que llegue la fecha.
        // Si quieres que cuente hacia atrás, descomenta las siguientes líneas:
        /*
        daysEl.textContent = days.toString().padStart(2, '0');
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
        */

        // Dejamos en cero si la fecha es en el futuro para que inicie la cuenta en el momento cero.
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';

        return;
    }

    // Convertir milisegundos a segundos totales
    const totalSeconds = Math.floor(diff / 1000);
    
    // Constantes de tiempo
    const secondsInDay = 3600 * 24;
    const secondsInHour = 3600;
    const secondsInMinute = 60;
    
    // Días
    const days = Math.floor(totalSeconds / secondsInDay);
    
    // Horas (el resto de los segundos después de contar los días)
    const hours = Math.floor((totalSeconds % secondsInDay) / secondsInHour);
    
    // Minutos (el resto de los segundos después de contar las horas)
    const minutes = Math.floor((totalSeconds % secondsInDay) / secondsInMinute);
    
    // Segundos (el resto)
    const seconds = totalSeconds % secondsInMinute;

    // Actualizar el DOM con formato de dos dígitos (ej: 05 en lugar de 5)
    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');
}

// Ejecutar la función inmediatamente y luego cada segundo (1000ms)
updateCounter(); 
setInterval(updateCounter, 1000);