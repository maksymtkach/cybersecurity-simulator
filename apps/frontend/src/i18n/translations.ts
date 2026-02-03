export type Language = 'en' | 'uk' | 'ru';

export const translations = {
  en: {
    // Phone step
    signInTitle: 'Sign in to Telegram',
    signInSubtitle: 'Please confirm your country code and enter your phone number.',
    country: 'Country',
    phoneNumber: 'Phone Number',
    next: 'NEXT',
    loginByQr: 'LOG IN BY QR CODE',
    loginByPasskey: 'LOG IN BY PASSKEY',

    // Code step
    codeSent: 'We have sent you a code in',
    telegram: 'Telegram',
    onOtherDevice: 'on your other device.',
    code: 'Code',

    // Password step
    enterPassword: 'Enter Password',
    passwordProtected: 'Your account is protected with an additional password.',
    password: 'Password',
    passwordPlaceholder: 'Enter your cloud password',
    submit: 'SUBMIT',
    forgotPassword: 'FORGOT PASSWORD?',

    // Warning step
    securityWarning: 'Security Warning',
    youJustShared: 'You just shared your data on a suspicious resource!',
    thisWasSimulation: 'This was a phishing attack simulation for training.',
    collectedData: 'Collected data:',
    phone: 'Phone',
    redirectingIn: 'Redirecting in',
    seconds: 'sec...',
    redirecting: 'Redirecting...',
    goNow: 'Go now',

    // Countries
    countries: {
      '+380': 'Ukraine',
      '+1': 'United States',
      '+44': 'United Kingdom',
      '+32': 'Belgium',
      '+33': 'France',
      '+49': 'Germany',
      '+31': 'Netherlands',
      '+34': 'Spain',
      '+39': 'Italy',
      '+48': 'Poland',
      '+81': 'Japan',
      '+86': 'China',
      '+91': 'India',
      '+55': 'Brazil',
    },
  },
  uk: {
    // Phone step
    signInTitle: 'Вхід до Telegram',
    signInSubtitle: 'Будь ласка, підтвердіть код країни та введіть номер телефону.',
    country: 'Країна',
    phoneNumber: 'Номер телефону',
    next: 'ДАЛІ',
    loginByQr: 'ВХІД ЗА QR-КОДОМ',
    loginByPasskey: 'ВХІД ЗА PASSKEY',

    // Code step
    codeSent: 'Ми надіслали вам код у',
    telegram: 'Telegram',
    onOtherDevice: 'на вашому іншому пристрої.',
    code: 'Код',

    // Password step
    enterPassword: 'Введіть пароль',
    passwordProtected: 'Ваш обліковий запис захищено додатковим паролем.',
    password: 'Пароль',
    passwordPlaceholder: 'Введіть ваш хмарний пароль',
    submit: 'ПІДТВЕРДИТИ',
    forgotPassword: 'ЗАБУЛИ ПАРОЛЬ?',

    // Warning step
    securityWarning: 'Попередження про безпеку',
    youJustShared: 'Ви щойно передали свої дані на підозрілий ресурс!',
    thisWasSimulation: 'Це була симуляція фішингової атаки для навчання.',
    collectedData: 'Зібрані дані:',
    phone: 'Телефон',
    redirectingIn: 'Перенаправлення через',
    seconds: 'сек...',
    redirecting: 'Перенаправлення...',
    goNow: 'Перейти зараз',

    // Countries
    countries: {
      '+380': 'Україна',
      '+1': 'США',
      '+44': 'Велика Британія',
      '+32': 'Бельгія',
      '+33': 'Франція',
      '+49': 'Німеччина',
      '+31': 'Нідерланди',
      '+34': 'Іспанія',
      '+39': 'Італія',
      '+48': 'Польща',
      '+81': 'Японія',
      '+86': 'Китай',
      '+91': 'Індія',
      '+55': 'Бразилія',
    },
  },
  ru: {
    // Phone step
    signInTitle: 'Вход в Telegram',
    signInSubtitle: 'Пожалуйста, подтвердите код страны и введите номер телефона.',
    country: 'Страна',
    phoneNumber: 'Номер телефона',
    next: 'ДАЛЕЕ',
    loginByQr: 'ВХОД ПО QR-КОДУ',
    loginByPasskey: 'ВХОД ПО PASSKEY',

    // Code step
    codeSent: 'Мы отправили вам код в',
    telegram: 'Telegram',
    onOtherDevice: 'на вашем другом устройстве.',
    code: 'Код',

    // Password step
    enterPassword: 'Введите пароль',
    passwordProtected: 'Ваш аккаунт защищён дополнительным паролем.',
    password: 'Пароль',
    passwordPlaceholder: 'Введите ваш облачный пароль',
    submit: 'ПОДТВЕРДИТЬ',
    forgotPassword: 'ЗАБЫЛИ ПАРОЛЬ?',

    // Warning step
    securityWarning: 'Предупреждение о безопасности',
    youJustShared: 'Вы только что передали свои данные на подозрительный ресурс!',
    thisWasSimulation: 'Это была симуляция фишинговой атаки для обучения.',
    collectedData: 'Собранные данные:',
    phone: 'Телефон',
    redirectingIn: 'Перенаправление через',
    seconds: 'сек...',
    redirecting: 'Перенаправление...',
    goNow: 'Перейти сейчас',

    // Countries
    countries: {
      '+380': 'Украина',
      '+1': 'США',
      '+44': 'Великобритания',
      '+32': 'Бельгия',
      '+33': 'Франция',
      '+49': 'Германия',
      '+31': 'Нидерланды',
      '+34': 'Испания',
      '+39': 'Италия',
      '+48': 'Польша',
      '+81': 'Япония',
      '+86': 'Китай',
      '+91': 'Индия',
      '+55': 'Бразилия',
    },
  },
} as const;

export type Translations = typeof translations[Language];
export type TranslationKey = keyof typeof translations.en;
