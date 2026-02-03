export function SecurityInfoPage() {
  const handleBackToStart = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#16213e] text-white">
      <header className="bg-[#0f0f23]/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold">Кібербезпека</h1>
                <p className="text-gray-400 text-xs sm:text-sm">Навчальний центр</p>
              </div>
            </div>
            <a
              href="/admin"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 text-gray-300 hover:text-white text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Адмін-панель
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <section className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Навчання завершено
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            Як захистити себе від фішингу
          </h2>
          <p className="text-base sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Ви щойно пройшли симуляцію фішингової атаки. Нижче — важлива інформація
            про те, як розпізнавати та уникати подібних загроз у реальному житті.
          </p>
        </section>

        <section className="mb-10 sm:mb-12">
          <div className="bg-[#1e1e3f] rounded-2xl p-6 sm:p-8 border border-gray-800">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3">Що таке фішинг?</h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Фішинг — це коли шахраї створюють підроблені сайти або надсилають повідомлення,
                  які виглядають як справжні (від банку, Telegram, Instagram тощо), щоб викрасти
                  ваші паролі та особисті дані.
                </p>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="text-red-300 text-sm">
                    <strong>Приклад:</strong> Ви отримуєте SMS: "Ваш акаунт Telegram заблоковано.
                    Перейдіть за посиланням для відновлення". Посилання веде на сайт, який виглядає
                    як Telegram, але насправді це підробка, яка краде ваш пароль.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-10 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </span>
            Як розпізнати фішинг
          </h3>
          <div className="grid gap-4">
            {[
              {
                title: 'Дивна адреса сайту',
                description: 'Справжній сайт Telegram — це telegram.org. Шахраї використовують схожі адреси: teIegram.org (з великою i замість l), telegram-login.com, tg-secure.net тощо.',
                example: 'Завжди дивіться на адресу в браузері. Якщо це не точна адреса сервісу — не вводьте дані.',
              },
              {
                title: 'Терміновість і залякування',
                description: 'Шахраї намагаються вас налякати: "Ваш акаунт буде видалено через 24 години!", "Терміново підтвердіть особу!". Справжні сервіси так не роблять.',
                example: 'Якщо повідомлення вимагає негайних дій і лякає наслідками — це майже завжди шахрайство.',
              },
              {
                title: 'Запит паролів та кодів',
                description: 'Жоден справжній сервіс ніколи не попросить вас надіслати пароль або код з SMS. Ці дані потрібні тільки вам для входу.',
                example: 'Якщо хтось (навіть "підтримка") просить код з SMS — це шахрай. Код з SMS вводиться тільки на офіційному сайті.',
              },
              {
                title: 'Помилки в тексті',
                description: 'Фішингові повідомлення часто містять граматичні помилки, дивні формулювання або машинний переклад.',
                example: 'Офіційні повідомлення від великих компаній завжди грамотно написані. Помилки — ознака підробки.',
              },
              {
                title: 'Підозрілий відправник',
                description: 'Перевіряйте, від кого прийшло повідомлення. Шахраї можуть використовувати схожі імена: "Telegram Support" замість офіційного акаунту.',
                example: 'В Telegram офіційні повідомлення приходять від акаунтів з синьою галочкою верифікації.',
              },
              {
                title: 'Немає захищеного з\'єднання',
                description: 'Справжні сайти банків та сервісів завжди використовують захищене з\'єднання (https:// та значок замка в браузері).',
                example: 'Якщо сайт просить ввести пароль, а в адресі немає замка — не вводьте нічого.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#1e1e3f]/50 rounded-xl p-5 sm:p-6 border border-gray-800"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-yellow-400 font-bold text-sm">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold mb-2 text-base sm:text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm sm:text-base mb-3">{item.description}</p>
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                      <p className="text-yellow-200 text-xs sm:text-sm">{item.example}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            Як захиститися
          </h3>
          <div className="space-y-4">
            {[
              {
                title: 'Увімкніть двофакторну автентифікацію',
                description: 'Це додатковий пароль, який захищає ваш акаунт навіть якщо хтось дізнається основний пароль.',
                howto: 'В Telegram: Налаштування → Конфіденційність → Двоетапна перевірка. Придумайте пароль, який знаєте тільки ви.',
              },
              {
                title: 'Не переходьте за підозрілими посиланнями',
                description: 'Якщо вам надіслали посилання з проханням "терміново" щось зробити — не натискайте.',
                howto: 'Краще самостійно відкрийте офіційний сайт або додаток і перевірте, чи дійсно є проблема з акаунтом.',
              },
              {
                title: 'Ніколи не діліться кодами з SMS',
                description: 'Код підтвердження — це ключ до вашого акаунту. Його не можна нікому повідомляти.',
                howto: 'Навіть якщо телефонує "служба безпеки банку" — кладіть слухавку. Справжній банк ніколи не питає коди.',
              },
              {
                title: 'Використовуйте різні паролі',
                description: 'Якщо ви використовуєте один пароль всюди, то зламавши один акаунт — зламають усі.',
                howto: 'Встановіть менеджер паролів (Bitwarden, 1Password) — він створить та запам\'ятає складні паролі за вас.',
              },
              {
                title: 'Перевіряйте адресу сайту',
                description: 'Перш ніж вводити пароль, переконайтеся, що ви на справжньому сайті.',
                howto: 'Зберігайте важливі сайти в закладках браузера і заходьте тільки через них, а не через посилання з повідомлень.',
              },
              {
                title: 'Оновлюйте додатки та систему',
                description: 'Оновлення закривають дірки в безпеці, якими можуть скористатися хакери.',
                howto: 'Увімкніть автоматичні оновлення на телефоні та комп\'ютері.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#1e1e3f]/50 rounded-xl p-5 sm:p-6 border border-gray-800"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 font-bold text-sm">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold mb-2 text-base sm:text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm sm:text-base mb-3">{item.description}</p>
                    <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                      <p className="text-green-200 text-xs sm:text-sm"><strong>Як зробити:</strong> {item.howto}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 sm:mb-12">
          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl p-6 sm:p-8 border border-red-500/30">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3">
              <svg className="w-6 sm:w-8 h-6 sm:h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Що робити, якщо вас зламали
            </h3>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              Якщо ви ввели свої дані на підозрілому сайті або підозрюєте, що ваш акаунт зламано:
            </p>
            <ol className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
                <span className="text-sm sm:text-base"><strong className="text-white">Негайно змініть пароль</strong> — зайдіть в налаштування акаунту через офіційний додаток і встановіть новий пароль.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
                <span className="text-sm sm:text-base"><strong className="text-white">Завершіть всі сесії</strong> — вийдіть з акаунту на всіх пристроях (зазвичай є така опція в налаштуваннях безпеки).</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
                <span className="text-sm sm:text-base"><strong className="text-white">Увімкніть двофакторну автентифікацію</strong> — якщо ще не зробили.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">4</span>
                <span className="text-sm sm:text-base"><strong className="text-white">Перевірте інші акаунти</strong> — якщо використовували той самий пароль деінде, змініть його там теж.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">5</span>
                <span className="text-sm sm:text-base"><strong className="text-white">Повідомте близьких</strong> — попередьте друзів і родину, що від вашого імені можуть надходити шахрайські повідомлення.</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="mb-10 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold mb-6">Корисні ресурси</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'CERT-UA',
                description: 'Українська команда реагування на кіберінциденти. Можна повідомити про фішинг.',
                url: 'https://cert.gov.ua/',
              },
              {
                title: 'Кіберполіція',
                description: 'Департамент кіберполіції. Приймає заяви про інтернет-шахрайство.',
                url: 'https://cyberpolice.gov.ua/',
              },
              {
                title: 'Дія',
                description: 'Офіційний портал державних послуг. Інформація про захист персональних даних.',
                url: 'https://diia.gov.ua/',
              },
            ].map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[#1e1e3f]/50 rounded-xl p-5 border border-gray-800 hover:border-blue-500/50 hover:bg-[#1e1e3f] transition-all group"
              >
                <h4 className="font-semibold mb-2 group-hover:text-blue-400 transition-colors text-base sm:text-lg">
                  {resource.title}
                  <svg className="w-4 h-4 inline-block ml-1 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </h4>
                <p className="text-gray-400 text-sm">{resource.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="text-center mb-10 sm:mb-12">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-6 sm:p-8 border border-blue-500/30">
            <h3 className="text-xl sm:text-2xl font-bold mb-3">Дякуємо за участь!</h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto text-sm sm:text-base">
              Тепер ви знаєте, як розпізнати фішинг та захистити себе.
              Розкажіть про це рідним та друзям — разом ми зробимо інтернет безпечнішим.
            </p>
            <button
              onClick={handleBackToStart}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-colors text-sm sm:text-base"
            >
              Повернутися на початок
            </button>
          </div>
        </section>

        <section>
          <a
            href="/admin"
            className="block bg-[#111]/80 hover:bg-[#1a1a1a] border border-gray-800 hover:border-gray-700 p-5 sm:p-6 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-gray-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200 group-hover:text-white transition-colors text-sm sm:text-base">Панель адміністратора</h4>
                  <p className="text-gray-500 text-xs sm:text-sm">Перегляд зібраних даних симуляції</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </a>
        </section>
      </main>

      <footer className="border-t border-gray-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 text-center text-gray-500 text-xs sm:text-sm">
          <p>Цей матеріал створено для навчальних цілей.</p>
          <p className="mt-1">Всі дані симуляції автоматично видаляються протягом 24 годин.</p>
        </div>
      </footer>
    </div>
  );
}
