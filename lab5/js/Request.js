export class Request {
  constructor({ name, email, topic, message, consent }) {
    this.name = name;
    this.email = email;
    this.topic = topic;
    this.message = message;
    this.consent = consent;
    this.createdAt = new Date();
  }

  printToConsole() {
    console.log('========== НОВОЕ ОБРАЩЕНИЕ ==========');
    console.log('Имя:', this.name);
    console.log('Электронная почта:', this.email);
    console.log('Тема:', this.topic);
    console.log('Сообщение:', this.message);
    console.log('Согласие:', this.consent ? 'подтверждено' : 'не подтверждено');
    console.log('Дата:', this.createdAt.toLocaleString('ru-RU'));
    console.log('====================================');
  }
}
