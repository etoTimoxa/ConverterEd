export const conversions = {
  length: {
    name: 'Длина и расстояние',
    icon: '📏',
    units: {
      meter: { name: 'Метры', short: 'м', abbr: 'm', toBase: 1, fromBase: 1, aliases: ['метр', 'meter', 'metre'] },
      kilometer: { name: 'Километры', short: 'км', abbr: 'km', toBase: 1000, fromBase: 0.001, aliases: ['километр', 'kilometer'] },
      centimeter: { name: 'Сантиметры', short: 'см', abbr: 'cm', toBase: 0.01, fromBase: 100, aliases: ['сантиметр', 'centimeter'] },
      millimeter: { name: 'Миллиметры', short: 'мм', abbr: 'mm', toBase: 0.001, fromBase: 1000, aliases: ['миллиметр', 'millimeter'] },
      micrometer: { name: 'Микрометры', short: 'мкм', abbr: 'μm', toBase: 1e-6, fromBase: 1e6, aliases: ['micrometer'] },
      nanometer: { name: 'Нанометры', short: 'нм', abbr: 'nm', toBase: 1e-9, fromBase: 1e9, aliases: ['nanometer'] },
      inch: { name: 'Дюймы', short: 'дюйм', abbr: 'in', toBase: 0.0254, fromBase: 39.3701, aliases: ['дюйм', 'inch', 'inches'] },
      foot: { name: 'Футы', short: 'фут', abbr: 'ft', toBase: 0.3048, fromBase: 3.28084, aliases: ['фут', 'foot', 'feet'] },
      yard: { name: 'Ярды', short: 'ярд', abbr: 'yd', toBase: 0.9144, fromBase: 1.09361, aliases: ['ярд', 'yard'] },
      mile: { name: 'Мили', short: 'миля', abbr: 'mi', toBase: 1609.344, fromBase: 0.000621371, aliases: ['миля', 'mile', 'miles'] },
      nautical_mile: { name: 'Морские мили', short: 'nmi', abbr: 'nmi', toBase: 1852, fromBase: 0.000539957, aliases: ['морская миля', 'nautical'] },
      light_year: { name: 'Световые годы', short: 'св. г.', abbr: 'ly', toBase: 9.461e15, fromBase: 1.057e-16, aliases: ['light year', 'световой год'] },
      astronomical_unit: { name: 'Астрономические единицы', short: 'а.е.', abbr: 'AU', toBase: 1.496e11, fromBase: 6.685e-12, aliases: ['au', 'астрономическая'] },
      parsec: { name: 'Парсеки', short: 'pc', abbr: 'pc', toBase: 3.086e16, fromBase: 3.24e-17, aliases: ['parsec'] },
      fathom: { name: 'Сажени', short: 'саж', abbr: 'fathom', toBase: 1.8288, fromBase: 0.546807, aliases: ['сажень', 'fathom'] },
    },
  },

  weight: {
    name: 'Вес и масса',
    icon: '⚖️',
    units: {
      kilogram: { name: 'Килограммы', short: 'кг', abbr: 'kg', toBase: 1, fromBase: 1, aliases: ['килограмм', 'kilogram'] },
      gram: { name: 'Граммы', short: 'г', abbr: 'g', toBase: 0.001, fromBase: 1000, aliases: ['грамм', 'gram'] },
      milligram: { name: 'Миллиграммы', short: 'мг', abbr: 'mg', toBase: 1e-6, fromBase: 1e6, aliases: ['milligram'] },
      metric_ton: { name: 'Тонны', short: 'т', abbr: 't', toBase: 1000, fromBase: 0.001, aliases: ['тонна', 'tonne', 'metric ton'] },
      pound: { name: 'Фунты', short: 'фунт', abbr: 'lb', toBase: 0.453592, fromBase: 2.20462, aliases: ['фунт', 'pound', 'lbs'] },
      ounce: { name: 'Унции', short: 'унц', abbr: 'oz', toBase: 0.0283495, fromBase: 35.274, aliases: ['унция', 'ounce'] },
      stone: { name: 'Стоуны', short: 'st', abbr: 'st', toBase: 6.35029, fromBase: 0.157473, aliases: ['stone', 'стоун'] },
      carat: { name: 'Караты', short: 'ct', abbr: 'ct', toBase: 0.0002, fromBase: 5000, aliases: ['карат', 'carat'] },
      grain: { name: 'Граны', short: 'gr', abbr: 'gr', toBase: 6.47989e-5, fromBase: 15432.4, aliases: ['grain'] },
      troy_ounce: { name: 'Тройские унции', short: 'oz t', abbr: 'oz t', toBase: 0.0311035, fromBase: 32.1507, aliases: ['troy ounce'] },
      short_ton: { name: 'Короткие тонны (US)', short: 'sh tn', abbr: 'sh tn', toBase: 907.185, fromBase: 0.00110231, aliases: ['short ton', 'us ton'] },
      long_ton: { name: 'Длинные тонны (UK)', short: 'l tn', abbr: 'l tn', toBase: 1016.05, fromBase: 0.000984207, aliases: ['long ton', 'uk ton'] },
    },
  },

  volume: {
    name: 'Объём',
    icon: '🥛',
    units: {
      liter: { name: 'Литры', short: 'л', abbr: 'L', toBase: 1, fromBase: 1, aliases: ['литр', 'liter', 'litre'] },
      milliliter: { name: 'Миллилитры', short: 'мл', abbr: 'mL', toBase: 0.001, fromBase: 1000, aliases: ['milliliter', 'миллилитр'] },
      cubic_meter: { name: 'Кубические метры', short: 'м³', abbr: 'm³', toBase: 1000, fromBase: 0.001, aliases: ['cubic meter', 'кубометр'] },
      cubic_centimeter: { name: 'Кубические сантиметры', short: 'см³', abbr: 'cm³', toBase: 0.001, fromBase: 1000, aliases: ['cc', 'куб см'] },
      gallon_us: { name: 'Галлоны (US)', short: 'gal US', abbr: 'gal', toBase: 3.78541, fromBase: 0.264172, aliases: ['галлон', 'gallon us', 'us gallon'] },
      gallon_uk: { name: 'Галлоны (UK)', short: 'gal UK', abbr: 'gal UK', toBase: 4.54609, fromBase: 0.219969, aliases: ['imperial gallon', 'uk gallon'] },
      quart_us: { name: 'Кварты (US)', short: 'qt', abbr: 'qt', toBase: 0.946353, fromBase: 1.05669, aliases: ['quart'] },
      pint_us: { name: 'Пинты (US)', short: 'pt', abbr: 'pt', toBase: 0.473176, fromBase: 2.11338, aliases: ['pint'] },
      fluid_ounce_us: { name: 'Жидкие унции (US)', short: 'fl oz', abbr: 'fl oz', toBase: 0.0295735, fromBase: 33.814, aliases: ['fluid ounce', 'fl oz us'] },
      cup_us: { name: 'Чашки (US)', short: 'cup', abbr: 'cup', toBase: 0.236588, fromBase: 4.22675, aliases: ['чашка', 'cup us'] },
      tablespoon_us: { name: 'Столовые ложки (US)', short: 'tbsp', abbr: 'tbsp', toBase: 0.0147868, fromBase: 67.628, aliases: ['tablespoon', 'ст ложка'] },
      teaspoon_us: { name: 'Чайные ложки (US)', short: 'tsp', abbr: 'tsp', toBase: 0.00492892, fromBase: 202.884, aliases: ['teaspoon', 'ч ложка'] },
      cubic_foot: { name: 'Кубические футы', short: 'ft³', abbr: 'ft³', toBase: 28.3168, fromBase: 0.0353147, aliases: ['cubic foot'] },
      barrel_oil: { name: 'Баррели (нефть)', short: 'bbl', abbr: 'bbl', toBase: 158.987, fromBase: 0.00628981, aliases: ['barrel', 'баррель'] },
    },
  },

  temperature: {
    name: 'Температура',
    icon: '🌡',
    specialConversion: true,
    units: {
      celsius: { name: 'Цельсии', short: '°C', abbr: '°C', aliases: ['celsius', 'цельсий', 'градус'] },
      fahrenheit: { name: 'Фаренгейты', short: '°F', abbr: '°F', aliases: ['fahrenheit', 'фаренгейт'] },
      kelvin: { name: 'Кельвины', short: 'K', abbr: 'K', aliases: ['kelvin', 'кельвин'] },
    },
  },

  area: {
    name: 'Площадь',
    icon: '📐',
    units: {
      square_meter: { name: 'Квадратные метры', short: 'м²', abbr: 'm²', toBase: 1, fromBase: 1, aliases: ['sq m', 'кв м'] },
      square_kilometer: { name: 'Квадратные километры', short: 'км²', abbr: 'km²', toBase: 1e6, fromBase: 1e-6, aliases: ['sq km'] },
      hectare: { name: 'Гектары', short: 'га', abbr: 'ha', toBase: 10000, fromBase: 0.0001, aliases: ['hectare', 'гектар'] },
      are: { name: 'Ары', short: 'а', abbr: 'a', toBase: 100, fromBase: 0.01, aliases: ['are', 'ар'] },
      square_centimeter: { name: 'Квадратные сантиметры', short: 'см²', abbr: 'cm²', toBase: 0.0001, fromBase: 10000, aliases: ['sq cm'] },
      square_mile: { name: 'Квадратные мили', short: 'mi²', abbr: 'mi²', toBase: 2589988.11, fromBase: 3.861e-7, aliases: ['sq mile'] },
      acre: { name: 'Акры', short: 'ac', abbr: 'ac', toBase: 4046.86, fromBase: 0.000247105, aliases: ['acre', 'акр'] },
      square_yard: { name: 'Квадратные ярды', short: 'yd²', abbr: 'yd²', toBase: 0.836127, fromBase: 1.19599, aliases: ['sq yd'] },
      square_foot: { name: 'Квадратные футы', short: 'ft²', abbr: 'ft²', toBase: 0.092903, fromBase: 10.7639, aliases: ['sq ft', 'кв фут'] },
      square_inch: { name: 'Квадратные дюймы', short: 'in²', abbr: 'in²', toBase: 0.00064516, fromBase: 1550, aliases: ['sq in'] },
    },
  },

  speed: {
    name: 'Скорость',
    icon: '🚀',
    units: {
      meter_per_second: { name: 'Метры в секунду', short: 'м/с', abbr: 'm/s', toBase: 1, fromBase: 1, aliases: ['mps', 'м/с'] },
      kilometer_per_hour: { name: 'Километры в час', short: 'км/ч', abbr: 'km/h', toBase: 0.277778, fromBase: 3.6, aliases: ['kph', 'км/ч'] },
      mile_per_hour: { name: 'Мили в час', short: 'mph', abbr: 'mph', toBase: 0.44704, fromBase: 2.23694, aliases: ['ми/ч', 'mph'] },
      foot_per_second: { name: 'Футы в секунду', short: 'ft/s', abbr: 'ft/s', toBase: 0.3048, fromBase: 3.28084, aliases: ['fps'] },
      knot: { name: 'Узлы', short: 'kn', abbr: 'kn', toBase: 0.514444, fromBase: 1.94384, aliases: ['knot', 'узел'] },
      mach: { name: 'Махи', short: 'Ma', abbr: 'Ma', toBase: 343, fromBase: 0.00291545, aliases: ['mach', 'мах'] },
      speed_of_light: { name: 'Скорость света', short: 'c', abbr: 'c', toBase: 299792458, fromBase: 3.33564e-9, aliases: ['light speed'] },
      kilometer_per_second: { name: 'Километры в секунду', short: 'км/с', abbr: 'km/s', toBase: 1000, fromBase: 0.001, aliases: ['km/s'] },
    },
  },

  pressure: {
    name: 'Давление',
    icon: '💨',
    units: {
      pascal: { name: 'Паскали', short: 'Па', abbr: 'Pa', toBase: 1, fromBase: 1, aliases: ['pascal', 'паскаль'] },
      kilopascal: { name: 'Килопаскали', short: 'кПа', abbr: 'kPa', toBase: 1000, fromBase: 0.001, aliases: ['kilopascal'] },
      megapascal: { name: 'Мегапаскали', short: 'МПа', abbr: 'MPa', toBase: 1e6, fromBase: 1e-6, aliases: ['megapascal'] },
      bar: { name: 'Бары', short: 'bar', abbr: 'bar', toBase: 100000, fromBase: 0.00001, aliases: ['бар'] },
      atmosphere: { name: 'Атмосферы', short: 'atm', abbr: 'atm', toBase: 101325, fromBase: 9.86923e-6, aliases: ['atmosphere', 'атм'] },
      psi: { name: 'PSI', short: 'psi', abbr: 'psi', toBase: 6894.76, fromBase: 0.000145038, aliases: ['фунт на дюйм'] },
      mmhg: { name: 'мм рт. ст.', short: 'mmHg', abbr: 'mmHg', toBase: 133.322, fromBase: 0.00750062, aliases: ['torr', 'торр'] },
      inhg: { name: 'дюймы рт. ст.', short: 'inHg', abbr: 'inHg', toBase: 3386.39, fromBase: 0.000295301, aliases: ['inch mercury'] },
    },
  },

  energy: {
    name: 'Энергия',
    icon: '⚡',
    units: {
      joule: { name: 'Джоули', short: 'Дж', abbr: 'J', toBase: 1, fromBase: 1, aliases: ['joule', 'джоуль'] },
      kilojoule: { name: 'Килоджоули', short: 'кДж', abbr: 'kJ', toBase: 1000, fromBase: 0.001, aliases: ['kilojoule'] },
      calorie: { name: 'Калории', short: 'cal', abbr: 'cal', toBase: 4.184, fromBase: 0.239006, aliases: ['калория', 'calorie'] },
      kilocalorie: { name: 'Килокалории', short: 'kcal', abbr: 'kcal', toBase: 4184, fromBase: 0.000239006, aliases: ['kilocalorie', 'ккал'] },
      watt_hour: { name: 'Ватт-часы', short: 'Wh', abbr: 'Wh', toBase: 3600, fromBase: 0.000277778, aliases: ['watt hour'] },
      kilowatt_hour: { name: 'Киловатт-часы', short: 'kWh', abbr: 'kWh', toBase: 3.6e6, fromBase: 2.77778e-7, aliases: ['kilowatt hour', 'квтч'] },
      btu: { name: 'BTU', short: 'BTU', abbr: 'BTU', toBase: 1055.06, fromBase: 0.000947817, aliases: ['british thermal unit'] },
      electronvolt: { name: 'Электронвольты', short: 'eV', abbr: 'eV', toBase: 1.60218e-19, fromBase: 6.242e18, aliases: ['electron volt'] },
    },
  },

  power: {
    name: 'Мощность',
    icon: '🔌',
    units: {
      watt: { name: 'Ватты', short: 'Вт', abbr: 'W', toBase: 1, fromBase: 1, aliases: ['watt', 'ватт'] },
      kilowatt: { name: 'Киловатты', short: 'кВт', abbr: 'kW', toBase: 1000, fromBase: 0.001, aliases: ['kilowatt'] },
      megawatt: { name: 'Мегаватты', short: 'МВт', abbr: 'MW', toBase: 1e6, fromBase: 1e-6, aliases: ['megawatt'] },
      horsepower_metric: { name: 'Лошадиные силы (метр.)', short: 'л.с.', abbr: 'PS', toBase: 735.499, fromBase: 0.00135962, aliases: ['metric hp', 'лс'] },
      horsepower: { name: 'Лошадиные силы (US)', short: 'hp', abbr: 'hp', toBase: 745.7, fromBase: 0.00134102, aliases: ['horsepower'] },
      btu_per_hour: { name: 'BTU/час', short: 'BTU/h', abbr: 'BTU/h', toBase: 0.293071, fromBase: 3.41214, aliases: ['btu hour'] },
      foot_pound_per_second: { name: 'Фут-фунт/с', short: 'ft·lb/s', abbr: 'ft·lb/s', toBase: 1.35582, fromBase: 0.737562, aliases: [] },
    },
  },

  time: {
    name: 'Время',
    icon: '⏱',
    units: {
      second: { name: 'Секунды', short: 'с', abbr: 's', toBase: 1, fromBase: 1, aliases: ['second', 'секунда', 'sec'] },
      millisecond: { name: 'Миллисекунды', short: 'мс', abbr: 'ms', toBase: 0.001, fromBase: 1000, aliases: ['millisecond'] },
      minute: { name: 'Минуты', short: 'мин', abbr: 'min', toBase: 60, fromBase: 0.0166667, aliases: ['minute', 'минута'] },
      hour: { name: 'Часы', short: 'ч', abbr: 'h', toBase: 3600, fromBase: 0.000277778, aliases: ['hour', 'час'] },
      day: { name: 'Дни', short: 'д', abbr: 'd', toBase: 86400, fromBase: 0.0000115741, aliases: ['day', 'день'] },
      week: { name: 'Недели', short: 'нед', abbr: 'wk', toBase: 604800, fromBase: 1.65344e-6, aliases: ['week', 'неделя'] },
      month: { name: 'Месяцы (30 дн.)', short: 'мес', abbr: 'mo', toBase: 2592000, fromBase: 3.85802e-7, aliases: ['month', 'месяц'] },
      year: { name: 'Годы (365 дн.)', short: 'г', abbr: 'yr', toBase: 31536000, fromBase: 3.17098e-8, aliases: ['year', 'год'] },
    },
  },

  data: {
    name: 'Хранение данных',
    icon: '💾',
    specialConversion: 'data',
    units: {
      byte: { name: 'Байты', short: 'B', abbr: 'B', toBase: 1, fromBase: 1, aliases: ['byte', 'байт'] },
      kilobyte: { name: 'Килобайты', short: 'KB', abbr: 'KB', toBase: 1024, fromBase: 0.0009765625, aliases: ['kilobyte', 'kb'] },
      megabyte: { name: 'Мегабайты', short: 'MB', abbr: 'MB', toBase: 1048576, fromBase: 9.53674e-7, aliases: ['megabyte', 'mb'] },
      gigabyte: { name: 'Гигабайты', short: 'GB', abbr: 'GB', toBase: 1073741824, fromBase: 9.31323e-10, aliases: ['gigabyte', 'gb'] },
      terabyte: { name: 'Терабайты', short: 'TB', abbr: 'TB', toBase: 1099511627776, fromBase: 9.09495e-13, aliases: ['terabyte', 'tb'] },
      petabyte: { name: 'Петабайты', short: 'PB', abbr: 'PB', toBase: 1125899906842624, fromBase: 8.88178e-16, aliases: ['petabyte'] },
      bit: { name: 'Биты', short: 'bit', abbr: 'bit', toBase: 0.125, fromBase: 8, aliases: ['бит'] },
      kibibyte: { name: 'Кибибайты', short: 'KiB', abbr: 'KiB', toBase: 1024, fromBase: 0.0009765625, aliases: ['kibibyte'] },
    },
  },

  angle: {
    name: 'Углы',
    icon: '📐',
    units: {
      degree: { name: 'Градусы', short: '°', abbr: '°', toBase: 1, fromBase: 1, aliases: ['degree', 'градус', 'deg'] },
      radian: { name: 'Радианы', short: 'rad', abbr: 'rad', toBase: 57.2958, fromBase: 0.0174533, aliases: ['radian', 'радиан'] },
      gradian: { name: 'Грады', short: 'gon', abbr: 'gon', toBase: 0.9, fromBase: 1.11111, aliases: ['gradian', 'grad'] },
      arcminute: { name: 'Угловые минуты', short: '′', abbr: '′', toBase: 0.0166667, fromBase: 60, aliases: ['arcminute'] },
      arcsecond: { name: 'Угловые секунды', short: '″', abbr: '″', toBase: 0.000277778, fromBase: 3600, aliases: ['arcsecond'] },
      turn: { name: 'Обороты', short: 'turn', abbr: 'turn', toBase: 360, fromBase: 0.00277778, aliases: ['revolution', 'оборот'] },
    },
  },

  cooking: {
    name: 'Кулинария',
    icon: '🍳',
    units: {
      cup_us: { name: 'Чашки (US)', short: 'cup', abbr: 'cup', toBase: 240, fromBase: 0.00416667, aliases: ['чашка', 'cup'] },
      tablespoon_us: { name: 'Столовые ложки', short: 'tbsp', abbr: 'tbsp', toBase: 15, fromBase: 0.0666667, aliases: ['ст ложка', 'tablespoon'] },
      teaspoon_us: { name: 'Чайные ложки', short: 'tsp', abbr: 'tsp', toBase: 5, fromBase: 0.2, aliases: ['ч ложка', 'teaspoon'] },
      milliliter: { name: 'Миллилитры', short: 'мл', abbr: 'mL', toBase: 1, fromBase: 1, aliases: ['ml', 'миллилитр'] },
      liter: { name: 'Литры', short: 'л', abbr: 'L', toBase: 1000, fromBase: 0.001, aliases: ['liter', 'литр'] },
      fluid_ounce_us: { name: 'Жидкие унции', short: 'fl oz', abbr: 'fl oz', toBase: 29.5735, fromBase: 0.033814, aliases: ['fluid ounce'] },
      pint_us: { name: 'Пинты', short: 'pt', abbr: 'pt', toBase: 473.176, fromBase: 0.00211338, aliases: ['pint'] },
      quart_us: { name: 'Кварты', short: 'qt', abbr: 'qt', toBase: 946.353, fromBase: 0.00105669, aliases: ['quart'] },
      dash: { name: 'Щепотка', short: 'dash', abbr: 'dash', toBase: 0.616, fromBase: 1.62338, aliases: ['щепотка'] },
      pinch: { name: 'Щепотка (pinch)', short: 'pinch', abbr: 'pinch', toBase: 0.308, fromBase: 3.24675, aliases: ['pinch'] },
    },
  },

  shoe: {
    name: 'Размер обуви',
    icon: '👟',
    specialConversion: 'shoe',
    units: {
      shoe_us_m: { name: 'US (муж.)', short: 'US M', abbr: 'US M', aliases: ['us men', 'us male', 'американский'] },
      shoe_us_w: { name: 'US (жен.)', short: 'US W', abbr: 'US W', aliases: ['us women', 'us female'] },
      shoe_uk: { name: 'UK', short: 'UK', abbr: 'UK', aliases: ['британский', 'english'] },
      shoe_eu: { name: 'EU', short: 'EU', abbr: 'EU', aliases: ['европейский', 'eur'] },
      shoe_cm: { name: 'Сантиметры (стелька)', short: 'см', abbr: 'cm', aliases: ['centimeter', 'длина стельки'] },
      shoe_jp: { name: 'JP (см)', short: 'JP', abbr: 'JP', aliases: ['japan', 'японский'] },
    },
  },

  clothing: {
    name: 'Размеры одежды',
    icon: '👕',
    specialConversion: 'clothing',
    units: {
      size_int: { name: 'Международный (XS–XXL)', short: 'INT', abbr: 'INT', aliases: ['xs', 's', 'm', 'l', 'xl', 'xxl'] },
      size_us: { name: 'US', short: 'US', abbr: 'US', aliases: ['american'] },
      size_eu: { name: 'EU', short: 'EU', abbr: 'EU', aliases: ['европейский'] },
      size_uk: { name: 'UK', short: 'UK', abbr: 'UK', aliases: ['британский'] },
      size_ru: { name: 'RU', short: 'RU', abbr: 'RU', aliases: ['российский', 'россия'] },
    },
  },

  fuel: {
    name: 'Расход топлива',
    icon: '⛽',
    specialConversion: 'fuel',
    units: {
      l_per_100km: { name: 'л/100 км', short: 'л/100км', abbr: 'L/100km', aliases: ['liters per 100km', 'литры на 100'] },
      km_per_l: { name: 'км/л', short: 'км/л', abbr: 'km/L', aliases: ['kilometers per liter'] },
      mpg_us: { name: 'MPG (US)', short: 'mpg', abbr: 'mpg', aliases: ['miles per gallon', 'мили на галлон'] },
      mpg_uk: { name: 'MPG (UK)', short: 'mpg UK', abbr: 'mpg UK', aliases: ['imperial mpg'] },
    },
  },
};

export const CATEGORY_KEYS = Object.keys(conversions);

export function getCategory(key) {
  return conversions[key];
}

export function getUnit(categoryKey, unitKey) {
  return conversions[categoryKey]?.units[unitKey];
}

export function getAllUnitsFlat() {
  const result = [];
  Object.entries(conversions).forEach(([catKey, category]) => {
    Object.entries(category.units).forEach(([unitKey, unit]) => {
      result.push({
        categoryKey: catKey,
        categoryName: category.name,
        categoryIcon: category.icon,
        unitKey,
        unit,
      });
    });
  });
  return result;
}
