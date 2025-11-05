"use client";

import { Input, Textarea, Button, Card, CardBody, CardHeader } from "@heroui/react";

export default function Contacts() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <Card className="w-full max-w-xl shadow-md">
        <CardHeader className="flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">Свяжитесь с нами</h1>
          <p className="text-gray-600 text-sm">
            Мы всегда рады ответить на ваши вопросы и предложения.
          </p>
        </CardHeader>

        <CardBody className="flex flex-col gap-4">
          <Input
            isRequired
            type="text"
            label="Имя"
            placeholder="Введите ваше имя"
          />
          <Input
            isRequired
            type="email"
            label="Email"
            placeholder="Введите ваш email"
          />
          <Textarea
            isRequired
            label="Сообщение"
            placeholder="Введите ваше сообщение..."
          />
          <Button color="primary" variant="shadow" className="mt-2">
            Отправить
          </Button>
        </CardBody>
      </Card>

      <div className="mt-8 text-center text-gray-700">
        <p>Email: <b>info@aisolutions.kz</b></p>
        <p>Телефон: <b>+7 (777) 123-45-67</b></p>
        <p>Адрес: г. Петропавловск, ул. Примерная, 10</p>
      </div>
    </main>
  );
}
