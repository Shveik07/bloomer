import Link from "next/link";
import Image from "next/image";
import Flower from "@/public/flower.png";
import { LEGAL_CONTACT } from "@/lib/legal-contact";

export const metadata = {
  title: "Условия использования | Bloomer",
  description:
    "Условия использования Bloomer — правила и рекомендации по использованию нашей платформы.",
};

export default function TermsOfServicePage() {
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
        <h1 className="text-3xl font-bold mb-2">Условия использования</h1>
        <p className="text-muted-foreground text-sm mb-10">
          Последнее обновление: 1 февраля 2025
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-sm">
          <section>
            <h2 className="text-xl font-semibold mb-3">
              1. Соглашение с условиями
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Получая доступ к Bloomer («мы», «наш» или «нас») на gobloomer.com или используя его,
              вы соглашаетесь соблюдать эти Условия использования. Если вы не согласны, не используйте
              наши услуги.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Описание сервиса
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Bloomer предоставляет универсальную платформу для цветочных магазинов для управления
              заказами, клиентами, доставками, маркетингом и связанными операциями. Мы оставляем за
              собой право изменять, приостанавливать или прекращать работу любой части сервиса в
              любое время.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              3. Регистрация аккаунта и ответственность
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Вы должны предоставить точную информацию при создании аккаунта и поддерживать ее в
              актуальном состоянии. Вы несете ответственность за все действия под вашим аккаунтом и
              за сохранение конфиденциальности вашего пароля. Вы должны немедленно уведомить нас о
              любом несанкционированном доступе.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Приемлемое использование
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Вы соглашаетесь не:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-1">
              <li>Нарушать любые применимые законы или нормативные акты</li>
              <li>Нарушать интеллектуальную собственность или права других лиц</li>
              <li>Передавать вредоносное ПО, спам или вредный контент</li>
              <li>Пытаться получить несанкционированный доступ к нашим системам или аккаунтам других лиц</li>
              <li>Использовать сервис в любых мошеннических или незаконных целях</li>
              <li>Вмешиваться в работу сервиса или его инфраструктуры или нарушать ее</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Сборы и оплата
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Оплата платных тарифов производится согласно ценам, действующим на момент подписки.
              Сборы не возвращаются, за исключением случаев, требуемых законом или указанных в нашей
              политике возврата. Мы можем изменять цены с уведомлением; продолжение использования
              после изменений означает принятие.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              6. Интеллектуальная собственность
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Bloomer и его контент, функции и функциональность принадлежат нам и защищены авторским
              правом и другими законами об интеллектуальной собственности. Вы не можете копировать,
              изменять или создавать производные работы без нашего письменного разрешения. Вы
              сохраняете право собственности на загружаемый контент; вы предоставляете нам лицензию
              на его использование для предоставления сервиса.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              7. Отказ от гарантий
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Сервис предоставляется «как есть» и «как доступно». Мы отказываемся от всех гарантий,
              явных или подразумеваемых, включая товарность, пригодность для определенной цели и
              ненарушение прав. Мы не гарантируем, что сервис будет бесперебойным или безошибочным.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              8. Ограничение ответственности
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              В максимальной степени, разрешенной законом, Bloomer и его аффилированные лица не несут
              ответственности за любые косвенные, случайные, специальные, последующие или штрафные
              убытки, или любую упущенную выгоду, данные или гудвил, возникающие в результате
              использования вами сервиса. Наша общая ответственность не превышает сумму, которую вы
              заплатили нам в течение двенадцати месяцев до предъявления претензии.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              9. Прекращение
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы можем приостановить или прекратить действие вашего аккаунта в любое время за
              нарушение этих условий или по любой другой причине. Вы можете закрыть свой аккаунт в
              любое время через настройки. После прекращения действия ваше право на использование
              сервиса прекращается. Положения, которые по своей природе должны оставаться в силе,
              остаются в силе.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              10. Изменения условий
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Мы можем время от времени обновлять эти Условия использования. Мы уведомим вас о
              существенных изменениях, разместив обновленные условия на этой странице и обновив
              дату «Последнее обновление». Продолжение использования после изменений означает
              принятие. Если вы не согласны, вы должны прекратить использование сервиса.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              11. Применимое право
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Эти условия регулируются законами Соединенных Штатов. Любые споры должны быть разрешены
              в судах компетентной юрисдикции.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              12. Свяжитесь с нами
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              По вопросам об этих Условиях использования свяжитесь с нами по адресу{" "}
              <a
                href={`mailto:${LEGAL_CONTACT.legalEmail}`}
                className="text-primary hover:underline"
              >
                {LEGAL_CONTACT.legalEmail}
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
