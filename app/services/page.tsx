"use client";
import { Card, CardHeader, CardBody, CardFooter, Button } from "@heroui/react";

export default function Services() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Наши услуги</h1>

      <div className="flex flex-wrap justify-center gap-6">
        <Card className="w-72">
          <CardHeader className="font-semibold">Интеграция AI в 1С</CardHeader>
          <CardBody>
            <p>Настраиваем локальные ИИ-модели для автоматизации задач в 1С.</p>
          </CardBody>
          <CardFooter>
            <Button color="primary" variant="shadow">
              Подробнее
            </Button>
          </CardFooter>
        </Card>

        <Card className="w-72">
          <CardHeader className="font-semibold">Автоматизация данных</CardHeader>
          <CardBody>
            <p>Реализуем обработку данных и отчётность через нейросети.</p>
          </CardBody>
          <CardFooter>
            <Button color="primary" variant="shadow">
              Подробнее
            </Button>
          </CardFooter>
        </Card>

        <Card className="w-72">
          <CardHeader className="font-semibold">Обучение персонала</CardHeader>
          <CardBody>
            <p>Проводим тренинги по использованию искусственного интеллекта.</p>
          </CardBody>
          <CardFooter>
            <Button color="primary" variant="shadow">
              Подробнее
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
