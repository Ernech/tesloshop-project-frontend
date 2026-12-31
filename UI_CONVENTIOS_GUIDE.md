1. Evita barras (/) y caracteres especiales dentro de [class.nombre] en Angular:
	• Clases con opacidad como border-base-content/10 rompen el analizador léxico si se escriben como [class.border-base-content/10].
	• Regla: Para clases dinámicas con modificadores de Tailwind, usa [class]="condicion ? 'clase-a' : 'clase-b'" o [ngClass].
2. Respeta la escala estándar de contenedores (max-w-7xl):
	• En Tailwind CSS, la escala nativa llega hasta max-w-7xl (1280px). Clases como max-w-8xl se ignoran si no las declaraste manualmente en tu configuración.
	• Regla: Usa max-w-7xl (o valores arbitrarios como max-w-[1440px]) para garantizar que el layout no se desborde en pantallas grandes.
3. Delega la separación de listas al contenedor padre (flex flex-col gap-*):
	• Evita poner márgenes verticales (my-2) en componentes hijos reutilizables como <cart-item-component />.
	• Regla: Controla el espaciado entre elementos desde el padre usando flex flex-col gap-3 para evitar márgenes extra al inicio o al final de la lista.
4. Combina items-start con sticky en layouts de dos columnas:
	• En CSS Grid, las columnas se estiran a la misma altura por defecto (items-stretch), lo que impide que sticky funcione.
	• Regla: Siempre acompaña un panel lateral fijo (lg:sticky lg:top-24) con items-start en el contenedor grid padre.
5. Diseña estados vacíos (Empty States) como bloques completos, no texto suelto:
	• Regla: Usa contenedores con border-dashed, padding generoso (py-16 o py-20), ícono descriptivo y un botón de acción claro (btn-primary) para guiar al usuario cuando no hay datos.
