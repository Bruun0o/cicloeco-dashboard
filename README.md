# 🌱 Projeto CicloEco

O **CicloEco** é uma solução de Internet das Coisas (IoT) focada em automação e sustentabilidade. O sistema monitora dados climáticos (temperatura e umidade do ar) e as condições da terra (umidade do solo) em tempo real através de um microcontrolador ESP32. 

Os dados são enviados para um banco de dados na nuvem e exibidos em um Dashboard web moderno e responsivo. Além do monitoramento visual, o painel atua como um centro de comando, permitindo o acionamento remoto de uma bomba d'água para irrigação, criando um ciclo eficiente e inteligente de cuidado ambiental.

### 🛠️ Tecnologias Utilizadas:
* **Hardware:** ESP32, Sensor de Umidade do Solo, Sensor DHT11, Módulo Relé 5V e Mini Bomba D'água.
* **Frontend:** React, Vite e biblioteca de ícones Lucide-React.
* **Backend e Nuvem:** Supabase (PostgreSQL e API REST).
* **Linguagens:** C++ (Arduino IDE) e JavaScript.