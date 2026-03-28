import Link from "next/link";
import Image from "next/image";
import Flower from "@/public/flower.png";
import { LEGAL_CONTACT } from "@/lib/legal-contact";

export const metadata = {
  title: "Политика конфиденциальности | Bloomer",
  description:
    "Политика конфиденциальности Bloomer — как мы собираем, используем и защищаем ваши данные.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="max-w-4xl mx-auto flex h-16 items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Image src={Flower} alt="Bloomer" width={24} height={24} />
            <span className="text-xl font-bold">Bloomer</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Вернуться на главную
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 md:px-8 py-12">
        <h1 className="text-3xl font-bold mb-2">Политика конфиденциальности</h1>
        <p className="text-muted-foreground text-sm mb-10">
          Последнее обновление: 1 февраля 2025
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-sm">
          <section>
            <h2 className="text-xl font-semibold mb-3">
              1. Введение
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Bloomer («мы», «наш» или «нас») управляет gobloomer.com
              и предоставляет универсальную платформу для цветочных магазинов. Эта Политика
              конфиденциальности объясняет, как мы собираем, используем, раскрываем и защищаем вашу
              информацию при использовании наших услуг.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Информация, которую мы собираем
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Мы можем собирать:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1">
              <li>
                <strong className="text-foreground">Информация об аккаунте:</strong>{" "}
                Имя, адрес электронной почты, пароль и данные бизнеса, которые вы предоставляете
                при регистрации.
              </li>
              <li>
                <strong className="text-foreground">Данные бизнеса:</strong>{" "}
                Списки клиентов, заказы, информация о доставке и маркетинговые данные
                которые вы добавляете на платформу.
              </li>
              <li>
                <strong className="text-foreground">Платежная информация:</strong>{" "}
                Платежные данные, обрабатываемые через нашего платежного провайдера; мы не храним
                полные номера платежных карт.
              </li>
              <li>
                <strong className="text-foreground">Данные об использовании:</strong>{" "}
                Как вы используете наши услуги, включая IP-адрес, информацию об устройстве и
                данные журнала.
              </li>
              <li>
                <strong className="text-foreground">Данные аутентификации:</strong>{" "}
                Когда вы входите через Google или других провайдеров, мы получаем от них основную
                информацию профиля (имя, электронная почта).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              3. Как мы используем вашу информацию
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы используем вашу информацию для предоставления и улучшения наших услуг,
              обработки заказов, отправки транзакционных писем (например, сброс пароля),
              поддержки маркетинговых автоматизаций, соблюдения юридических обязательств и
              защиты нашей платформы и пользователей.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Сторонние сервисы
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Мы используем сторонние сервисы, которые могут обрабатывать ваши данные:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1">
              <li>
                <strong className="text-foreground">Аутентификация:</strong>{" "}
                NextAuth (управление сессиями) и OAuth-провайдеры (например, Google).
              </li>
              <li>
                <strong className="text-foreground">Электронная почта:</strong>{" "}
                Resend для транзакционных и маркетинговых писем.
              </li>
              <li>
                <strong className="text-foreground">Обработка платежей:</strong>{" "}
                Square и/или другие платежные провайдеры, которые вы подключаете.
              </li>
              <li>
                <strong className="text-foreground">Хостинг:</strong>{" "}
                Vercel, MongoDB и другие инфраструктурные провайдеры.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-3">
              У этих провайдеров есть собственные политики конфиденциальности, регулирующие использование
              данных.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Безопасность данных
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы используем стандартные отраслевые меры для защиты ваших данных, включая
              шифрование при передаче (HTTPS) и безопасную аутентификацию. Пароли
              хешируются и никогда не хранятся в открытом виде.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              6. Ваши права
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              В зависимости от вашего местоположения у вас могут быть права на доступ, исправление,
              удаление или экспорт ваших персональных данных. Вы можете управлять информацией
              аккаунта в своей панели управления. Для запросов, которые мы не можем выполнить,
              свяжитесь с нами по указанному ниже адресу электронной почты.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              7. Файлы cookie и аналогичные технологии
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы используем файлы cookie и аналогичные технологии для аутентификации,
              управления сессиями и аналитики. Вы можете контролировать настройки файлов cookie
              через настройки браузера.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              8. Конфиденциальность детей
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Наши услуги не предназначены для лиц младше 16 лет. Мы сознательно
              не собираем информацию от детей.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              9. Изменения в этой политике
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы можем время от времени обновлять эту Политику конфиденциальности. Мы уведомим
              вас о существенных изменениях, разместив обновленную политику на этой странице
              и обновив дату «Последнее обновление».
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              10. Свяжитесь с нами
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              По вопросам об этой Политике конфиденциальности или наших практиках работы с данными,
              свяжитесь с нами по адресу{" "}
              <a
                href={`mailto:${LEGAL_CONTACT.privacyEmail}`}
                className="text-primary hover:underline"
              >
                {LEGAL_CONTACT.privacyEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Вернуться на Bloomer
          </Link>
        </div>
      </main>

      <footer className="border-t py-6 px-4 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Image src={Flower} alt="Bloomer" width={20} height={20} />
            <span className="font-semibold text-foreground">Bloomer</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Условия использования
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
